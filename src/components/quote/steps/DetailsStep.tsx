import { useState } from 'react';
import { ChevronRight, ChevronLeft, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useQuoteStore, calcArea, calcPerimeter, calcWallArea } from '@/lib/store';
import { QUOTE_TYPES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { QuoteTypeId, Room, Task, LineItem, QuoteAnswer } from '@/lib/types';

const generateId = () => Math.random().toString(36).substr(2, 9);

export function DetailsStep() {
  const { 
    selectedQuoteTypes, projectRooms, quoteAnswers, 
    updateAnswer, setCurrentStep, setLineItems,
    tasks, materials, roles, quoteSettings,
    selectedClient, selectedProject
  } = useQuoteStore();
  
  const [validationWarnings, setValidationWarnings] = useState<string[]>([]);

  const validateQuote = (): string[] => {
    const warnings: string[] = [];
    
    // Check client
    if (!selectedClient) {
      warnings.push('No client selected (Step 1)');
    }
    
    // Check project
    if (!selectedProject) {
      warnings.push('No project selected (Step 2)');
    }
    
    // Check rooms
    if (projectRooms.length === 0) {
      warnings.push('No rooms defined (Step 3)');
    }
    
    // Check quote types
    if (selectedQuoteTypes.length === 0) {
      warnings.push('No work types selected (Step 4)');
    }
    
    // Check if any work is actually included for selected types
    let hasIncludedWork = false;
    
    selectedQuoteTypes.forEach(typeId => {
      if (typeId === 'flooring') {
        const hasFlooringRoom = projectRooms.some(r => quoteAnswers[`flooring_${r.id}`]?.include);
        const hasStairs = quoteAnswers.flooring_stairs?.include;
        if (!hasFlooringRoom && !hasStairs) {
          warnings.push('Flooring: No rooms or stairs selected');
        } else {
          hasIncludedWork = true;
        }
      }
      
      if (typeId === 'painting') {
        const hasPaintingRoom = projectRooms.some(r => quoteAnswers[`painting_${r.id}`]?.include);
        if (!hasPaintingRoom) {
          warnings.push('Painting: No rooms selected');
        } else {
          hasIncludedWork = true;
        }
      }
      
      if (typeId === 'lighting') {
        const hasLightingRoom = projectRooms.some(r => quoteAnswers[`lighting_${r.id}`]?.include);
        if (!hasLightingRoom) {
          warnings.push('Lighting: No rooms selected');
        } else {
          hasIncludedWork = true;
        }
      }
      
      if (typeId === 'bathroom') {
        const a = quoteAnswers.bathroom || {};
        const hasAnyBathroomWork = a.fullReno || a.stripOut || a.firstPlumb || a.firstElec || 
          a.tileWalls || a.tileFloor || a.secondPlumb || a.secondElec;
        if (!hasAnyBathroomWork) {
          warnings.push('Bathroom: No work items selected');
        } else {
          hasIncludedWork = true;
        }
      }
      
      if (typeId === 'external') {
        const a = quoteAnswers.external || {};
        const hasAnyExternalWork = parseFloat(a.paving as string) > 0 || 
          parseFloat(a.decking as string) > 0 || parseFloat(a.grass as string) > 0;
        if (!hasAnyExternalWork) {
          warnings.push('External: No areas specified');
        } else {
          hasIncludedWork = true;
        }
      }
      
      if (typeId === 'kitchen') {
        const a = quoteAnswers.kitchen || {};
        const hasAnyKitchenWork = a.fullInstall || 
          parseInt(a.wallCabinets as string) > 0 || 
          parseInt(a.baseCabinets as string) > 0 || 
          parseFloat(a.worktop as string) > 0;
        if (!hasAnyKitchenWork) {
          warnings.push('Kitchen: No work items selected');
        } else {
          hasIncludedWork = true;
        }
      }
    });
    
    if (selectedQuoteTypes.length > 0 && !hasIncludedWork) {
      warnings.push('No actual work items will be generated');
    }
    
    return warnings;
  };

  const calculateLineItem = (task: Task, qty: number, roomName: string, roomId: string): LineItem => {
    const role = roles.find(r => r.id === task.roleId);
    let labourCost = 0;
    const labourHours = task.timePerUnit * task.crewSize * qty;
    
    if (task.pricingMode === 'unit_rate') {
      labourCost = task.unitRate * qty;
    } else {
      labourCost = labourHours * (role?.hourlyRateSell || 45);
    }

    let materialCost = 0;
    if (task.linkedMaterials?.length > 0) {
      task.linkedMaterials.forEach(matId => {
        const mat = materials.find(m => m.id === matId);
        if (mat?.isActive) {
          const required = qty * (1 + (mat.wasteFactor / 100));
          let packCost = 0;
          if (mat.coveragePerPack && mat.coveragePerPack > 0) {
            const packs = Math.ceil(required / mat.coveragePerPack);
            packCost = packs * mat.sellPrice;
          } else {
            packCost = required * mat.sellPrice;
          }
          materialCost += packCost;
        }
      });
    }

    const markup = quoteSettings.globalMarkup / 100;
    const subtotal = (labourCost + materialCost) * (1 + markup);
    const vat = subtotal * (quoteSettings.vatRate / 100);

    return {
      id: generateId(),
      taskId: task.id,
      taskName: task.name,
      roomName,
      roomId,
      quantity: qty,
      unit: task.unitType,
      labourHours: Math.round(labourHours * 100) / 100,
      labourCost: Math.round(labourCost * 100) / 100,
      materialCost: Math.round(materialCost * 100) / 100,
      subtotal: Math.round(subtotal * 100) / 100,
      vat: Math.round(vat * 100) / 100,
      total: Math.round((subtotal + vat) * 100) / 100,
    };
  };

  const handleGenerateQuote = () => {
    const warnings = validateQuote();
    setValidationWarnings(warnings);
    
    // Allow generation even with warnings (user can proceed)
    generateQuoteItems();
  };

  const generateQuoteItems = () => {
    const lineItems: LineItem[] = [];

    // Flooring
    if (selectedQuoteTypes.includes('flooring')) {
      projectRooms.forEach(r => {
        const a = quoteAnswers[`flooring_${r.id}`];
        if (!a?.include) return;
        const area = calcArea(r.length, r.width);
        const perim = calcPerimeter(r.length, r.width);

        if (a.removeOld) {
          const t = tasks.find(t => t.id === 't7');
          if (t) lineItems.push(calculateLineItem(t, area, r.name, r.id));
        }

        const typeMap: Record<string, string> = { laminate: 't1', lvt: 't2', tile: 't3' };
        const ft = tasks.find(t => t.id === typeMap[a.flooringType as string]);
        if (ft) lineItems.push(calculateLineItem(ft, area, r.name, r.id));

        if (a.skirting === 'new') {
          const t = tasks.find(t => t.id === 't6');
          if (t) lineItems.push(calculateLineItem(t, perim, r.name, r.id));
        } else if (a.skirting === 'reinstall') {
          const t = tasks.find(t => t.id === 't5');
          if (t) lineItems.push(calculateLineItem(t, 1, r.name, r.id));
        }
      });

      const sa = quoteAnswers.flooring_stairs;
      if (sa?.include && sa?.stepCount) {
        const t = tasks.find(t => t.id === 't4');
        if (t) lineItems.push(calculateLineItem(t, parseInt(sa.stepCount as string), 'Stairs', 'stairs'));
      }
    }

    // Painting
    if (selectedQuoteTypes.includes('painting')) {
      projectRooms.forEach(r => {
        const a = quoteAnswers[`painting_${r.id}`];
        if (!a?.include) return;
        const area = calcArea(r.length, r.width);
        const wa = calcWallArea(calcPerimeter(r.length, r.width), r.height || 2.4);

        if (a.prep) {
          const t = tasks.find(t => t.id === 't14');
          if (t) lineItems.push(calculateLineItem(t, wa, r.name, r.id));
        }
        if (a.walls) {
          const t = tasks.find(t => t.id === 't10');
          if (t) lineItems.push(calculateLineItem(t, wa, r.name, r.id));
        }
        if (a.ceiling) {
          const t = tasks.find(t => t.id === 't11');
          if (t) lineItems.push(calculateLineItem(t, area, r.name, r.id));
        }
        if (a.doors && a.doorCount) {
          const t = tasks.find(t => t.id === 't12');
          if (t) lineItems.push(calculateLineItem(t, parseInt(a.doorCount as string), r.name, r.id));
        }
        if (a.woodwork) {
          const t = tasks.find(t => t.id === 't13');
          if (t) lineItems.push(calculateLineItem(t, 1, r.name, r.id));
        }
      });
    }

    // Lighting
    if (selectedQuoteTypes.includes('lighting')) {
      projectRooms.forEach(r => {
        const a = quoteAnswers[`lighting_${r.id}`];
        if (!a?.include) return;

        const add = (tid: string, qty: number) => {
          if (qty > 0) {
            const t = tasks.find(t => t.id === tid);
            if (t) lineItems.push(calculateLineItem(t, qty, r.name, r.id));
          }
        };

        add('t20', parseInt(a.newDownlights as string) || 0);
        add('t21', parseInt(a.replaceDownlights as string) || 0);
        add('t22', parseInt(a.pendants as string) || 0);
        add('t23', parseInt(a.sockets as string) || 0);
        add('t25', parseInt(a.dimmers as string) || 0);
      });
    }

    // Bathroom
    if (selectedQuoteTypes.includes('bathroom')) {
      const a = quoteAnswers.bathroom || {};
      const br = projectRooms.find(r => r.name.toLowerCase().includes('bath')) || projectRooms[0];
      const rn = br?.name || 'Bathroom';
      const rid = br?.id || 'bathroom';

      if (a.fullReno === true) {
        const t = tasks.find(t => t.id === 't39');
        if (t) lineItems.push(calculateLineItem(t, 1, rn, rid));
      } else {
        if (a.stripOut) {
          const t = tasks.find(t => t.id === 't30');
          if (t) lineItems.push(calculateLineItem(t, 1, rn, rid));
        }
        if (a.firstPlumb) {
          const t = tasks.find(t => t.id === 't31');
          if (t) lineItems.push(calculateLineItem(t, 1, rn, rid));
        }
        if (a.firstElec) {
          const t = tasks.find(t => t.id === 't32');
          if (t) lineItems.push(calculateLineItem(t, 1, rn, rid));
        }
        if (a.tileWalls && a.wallArea) {
          const t = tasks.find(t => t.id === 't33');
          if (t) lineItems.push(calculateLineItem(t, parseFloat(a.wallArea as string), rn, rid));
        }
        if (a.tileFloor && br) {
          const t = tasks.find(t => t.id === 't34');
          if (t) lineItems.push(calculateLineItem(t, calcArea(br.length, br.width), rn, rid));
        }
        if (a.secondPlumb) {
          const t = tasks.find(t => t.id === 't35');
          if (t) lineItems.push(calculateLineItem(t, 1, rn, rid));
        }
        if (a.secondElec) {
          const t = tasks.find(t => t.id === 't36');
          if (t) lineItems.push(calculateLineItem(t, 1, rn, rid));
        }
      }
    }

    // External
    if (selectedQuoteTypes.includes('external')) {
      const a = quoteAnswers.external || {};
      if (parseFloat(a.paving as string) > 0) {
        const t = tasks.find(t => t.id === 't40');
        if (t) lineItems.push(calculateLineItem(t, parseFloat(a.paving as string), 'External', 'external'));
      }
      if (parseFloat(a.decking as string) > 0) {
        const t = tasks.find(t => t.id === 't41');
        if (t) lineItems.push(calculateLineItem(t, parseFloat(a.decking as string), 'External', 'external'));
      }
      if (parseFloat(a.grass as string) > 0) {
        const tid = a.grassType === 'offcuts' ? 't43' : 't42';
        const t = tasks.find(t => t.id === tid);
        if (t) lineItems.push(calculateLineItem(t, parseFloat(a.grass as string), 'External', 'external'));
      }
    }

    // Kitchen
    if (selectedQuoteTypes.includes('kitchen')) {
      const a = quoteAnswers.kitchen || {};
      const kr = projectRooms.find(r => r.name.toLowerCase().includes('kitchen')) || projectRooms[0];
      const rn = kr?.name || 'Kitchen';
      const rid = kr?.id || 'kitchen';

      if (a.fullInstall === true) {
        const t = tasks.find(t => t.id === 't53');
        if (t) lineItems.push(calculateLineItem(t, 1, rn, rid));
      } else {
        if (parseInt(a.wallCabinets as string) > 0) {
          const t = tasks.find(t => t.id === 't50');
          if (t) lineItems.push(calculateLineItem(t, parseInt(a.wallCabinets as string), rn, rid));
        }
        if (parseInt(a.baseCabinets as string) > 0) {
          const t = tasks.find(t => t.id === 't51');
          if (t) lineItems.push(calculateLineItem(t, parseInt(a.baseCabinets as string), rn, rid));
        }
        if (parseFloat(a.worktop as string) > 0) {
          const t = tasks.find(t => t.id === 't52');
          if (t) lineItems.push(calculateLineItem(t, parseFloat(a.worktop as string), rn, rid));
        }
      }
    }

    // Consumables
    if (quoteSettings.consumablesEnabled && quoteSettings.consumablesPercent > 0) {
      const totalMat = lineItems.reduce((s, i) => s + i.materialCost, 0);
      const consVal = totalMat * (quoteSettings.consumablesPercent / 100);
      const markup = quoteSettings.globalMarkup / 100;
      const subtotal = consVal * (1 + markup);
      const vat = subtotal * (quoteSettings.vatRate / 100);
      
      lineItems.push({
        id: generateId(),
        taskId: 'consumables',
        taskName: 'Consumables and sundries',
        roomName: 'General',
        roomId: 'general',
        quantity: 1,
        unit: 'allowance',
        labourHours: 0,
        labourCost: 0,
        materialCost: Math.round(consVal * 100) / 100,
        subtotal: Math.round(subtotal * 100) / 100,
        vat: Math.round(vat * 100) / 100,
        total: Math.round((subtotal + vat) * 100) / 100,
        isConsumables: true,
      });
    }

    setLineItems(lineItems);
    setCurrentStep(6);
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Project Details</h2>
        <p className="text-muted-foreground">Answer questions for each scope</p>
      </div>

      {validationWarnings.length > 0 && (
        <Alert variant="destructive" className="mb-6 border-warning bg-warning/10">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <AlertDescription className="text-warning-foreground">
            <span className="font-semibold block mb-2">Missing information:</span>
            <ul className="list-disc list-inside space-y-1">
              {validationWarnings.map((warning, idx) => (
                <li key={idx} className="text-sm">{warning}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-6">
        {selectedQuoteTypes.length === 0 ? (
          <Alert className="border-muted">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              No work types selected. Go to <button onClick={() => setCurrentStep(4)} className="underline font-medium text-primary">Step 4</button> to select work types.
            </AlertDescription>
          </Alert>
        ) : (
          selectedQuoteTypes.map(typeId => {
            const typeInfo = QUOTE_TYPES.find(t => t.id === typeId);
            return (
              <Card key={typeId} className="border-border overflow-hidden">
                <CardHeader className="bg-gradient-dark text-primary-foreground py-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="text-xl">{typeInfo?.icon}</span>
                    {typeInfo?.label}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  {typeId === 'flooring' && <FlooringQuestions />}
                  {typeId === 'painting' && <PaintingQuestions />}
                  {typeId === 'lighting' && <LightingQuestions />}
                  {typeId === 'bathroom' && <BathroomQuestions />}
                  {typeId === 'external' && <ExternalQuestions />}
                  {typeId === 'kitchen' && <KitchenQuestions />}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      <div className="flex gap-4 mt-6">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(4)}
          className="flex-1 border-2"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={handleGenerateQuote}
          className="flex-1 bg-primary hover:bg-primary/90"
        >
          Generate Quote
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}

function FlooringQuestions() {
  const { projectRooms, quoteAnswers, updateAnswer } = useQuoteStore();

  return (
    <div className="space-y-4">
      {projectRooms.map(room => {
        const a = quoteAnswers[`flooring_${room.id}`] || {};
        return (
          <RoomQuestion
            key={room.id}
            room={room}
            answerKey={`flooring_${room.id}`}
            answer={a}
          >
            {a.include && (
              <div className="space-y-4 mt-4">
                <div>
                  <Label className="text-sm mb-2 block">Flooring type?</Label>
                  <div className="flex flex-wrap gap-2">
                    {['laminate', 'lvt', 'tile'].map(type => (
                      <Button
                        key={type}
                        variant={a.flooringType === type ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => updateAnswer(`flooring_${room.id}`, 'flooringType', type)}
                        className="capitalize"
                      >
                        {type}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label className="text-sm mb-2 block">Remove old flooring?</Label>
                  <div className="flex gap-2">
                    <Button
                      variant={a.removeOld === true ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateAnswer(`flooring_${room.id}`, 'removeOld', true)}
                    >
                      Yes
                    </Button>
                    <Button
                      variant={a.removeOld === false ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => updateAnswer(`flooring_${room.id}`, 'removeOld', false)}
                    >
                      No
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-sm mb-2 block">Skirting?</Label>
                  <div className="flex flex-wrap gap-2">
                    {[{ v: 'none', l: 'Leave' }, { v: 'reinstall', l: 'Reinstall' }, { v: 'new', l: 'New' }].map(opt => (
                      <Button
                        key={opt.v}
                        variant={a.skirting === opt.v ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => updateAnswer(`flooring_${room.id}`, 'skirting', opt.v)}
                      >
                        {opt.l}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </RoomQuestion>
        );
      })}
      
      <StairsQuestion />
    </div>
  );
}

function PaintingQuestions() {
  const { projectRooms, quoteAnswers, updateAnswer } = useQuoteStore();

  return (
    <div className="space-y-4">
      {projectRooms.map(room => {
        const a = quoteAnswers[`painting_${room.id}`] || {};
        const wa = calcWallArea(calcPerimeter(room.length, room.width), room.height || 2.4);
        
        return (
          <RoomQuestion
            key={room.id}
            room={room}
            answerKey={`painting_${room.id}`}
            answer={a}
            subtitle={`Walls: ~${wa.toFixed(0)}m²`}
          >
            {a.include && (
              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'walls', label: 'Walls' },
                    { key: 'ceiling', label: 'Ceiling' },
                    { key: 'woodwork', label: 'Skirting' },
                    { key: 'prep', label: 'Prep' },
                  ].map(opt => (
                    <label key={opt.key} className={cn(
                      'flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all',
                      a[opt.key] ? 'border-primary bg-accent' : 'border-border'
                    )}>
                      <Checkbox
                        checked={!!a[opt.key]}
                        onCheckedChange={(checked) => updateAnswer(`painting_${room.id}`, opt.key, checked)}
                      />
                      <span className="text-sm font-medium">{opt.label}</span>
                    </label>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <label className={cn(
                    'flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all',
                    a.doors ? 'border-primary bg-accent' : 'border-border'
                  )}>
                    <Checkbox
                      checked={!!a.doors}
                      onCheckedChange={(checked) => updateAnswer(`painting_${room.id}`, 'doors', checked)}
                    />
                    <span className="text-sm font-medium">Doors</span>
                  </label>
                  {a.doors && (
                    <Input
                      type="number"
                      placeholder="qty"
                      value={String(a.doorCount || '')}
                      onChange={(e) => updateAnswer(`painting_${room.id}`, 'doorCount', e.target.value)}
                      className="w-20 border-2"
                    />
                  )}
                </div>
              </div>
            )}
          </RoomQuestion>
        );
      })}
    </div>
  );
}

function LightingQuestions() {
  const { projectRooms, quoteAnswers, updateAnswer } = useQuoteStore();

  const fields = [
    { key: 'newDownlights', label: 'New downlights', hint: '€115 each' },
    { key: 'replaceDownlights', label: 'Replace downlights', hint: '€85 each' },
    { key: 'pendants', label: 'Pendants', hint: '€95 each' },
    { key: 'sockets', label: 'New sockets', hint: '€65 each' },
    { key: 'dimmers', label: 'Dimmers', hint: '€60 each' },
  ];

  return (
    <div className="space-y-4">
      {projectRooms.map(room => {
        const a = quoteAnswers[`lighting_${room.id}`] || {};
        
        return (
          <RoomQuestion
            key={room.id}
            room={room}
            answerKey={`lighting_${room.id}`}
            answer={a}
          >
            {a.include && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
                {fields.map(f => (
                  <div key={f.key}>
                    <Label className="text-xs text-muted-foreground">{f.label}</Label>
                  <Input
                    type="number"
                    value={String(a[f.key] || '')}
                    onChange={(e) => updateAnswer(`lighting_${room.id}`, f.key, e.target.value)}
                    className="border-2 mt-1"
                  />
                    <p className="text-xs text-muted-foreground mt-1">{f.hint}</p>
                  </div>
                ))}
              </div>
            )}
          </RoomQuestion>
        );
      })}
    </div>
  );
}

function BathroomQuestions() {
  const { quoteAnswers, updateAnswer } = useQuoteStore();
  const a = quoteAnswers.bathroom || {};

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-sm mb-3 block font-semibold">Type of Work</Label>
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant={a.fullReno === true ? 'default' : 'outline'}
            className="h-auto py-4 flex-col"
            onClick={() => updateAnswer('bathroom', 'fullReno', true)}
          >
            <span className="font-bold">Full Renovation</span>
            <span className="text-xs opacity-70">€4,000 base</span>
          </Button>
          <Button
            variant={a.fullReno === false ? 'default' : 'outline'}
            className="h-auto py-4 flex-col"
            onClick={() => updateAnswer('bathroom', 'fullReno', false)}
          >
            <span className="font-bold">Itemised</span>
            <span className="text-xs opacity-70">Pick tasks</span>
          </Button>
        </div>
      </div>

      {a.fullReno === false && (
        <div className="space-y-3 pt-4 border-t border-border">
          <div className="grid grid-cols-2 gap-2">
            {[
              { key: 'stripOut', label: 'Strip out' },
              { key: 'firstPlumb', label: '1st fix plumb' },
              { key: 'firstElec', label: '1st fix elec' },
              { key: 'secondPlumb', label: '2nd fix plumb' },
              { key: 'secondElec', label: '2nd fix elec' },
              { key: 'tileFloor', label: 'Tile floor' },
            ].map(opt => (
              <label key={opt.key} className={cn(
                'flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all',
                a[opt.key] ? 'border-primary bg-accent' : 'border-border'
              )}>
                <Checkbox
                  checked={!!a[opt.key]}
                  onCheckedChange={(checked) => updateAnswer('bathroom', opt.key, checked)}
                />
                <span className="text-sm font-medium">{opt.label}</span>
              </label>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <label className={cn(
              'flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all',
              a.tileWalls ? 'border-primary bg-accent' : 'border-border'
            )}>
              <Checkbox
                checked={!!a.tileWalls}
                onCheckedChange={(checked) => updateAnswer('bathroom', 'tileWalls', checked)}
              />
              <span className="text-sm font-medium">Tile walls</span>
            </label>
            {a.tileWalls && (
              <Input
                type="number"
                placeholder="m²"
                value={String(a.wallArea || '')}
                onChange={(e) => updateAnswer('bathroom', 'wallArea', e.target.value)}
                className="w-24 border-2"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ExternalQuestions() {
  const { quoteAnswers, updateAnswer } = useQuoteStore();
  const a = quoteAnswers.external || {};

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        {[
          { key: 'paving', label: 'Paving (m²)', hint: '€180/m²' },
          { key: 'decking', label: 'Decking (m²)', hint: '€120/m²' },
          { key: 'grass', label: 'Grass (m²)', hint: a.grassType === 'offcuts' ? '€40/m²' : '€80/m²' },
        ].map(f => (
          <div key={f.key}>
            <Label className="text-sm">{f.label}</Label>
            <Input
              type="number"
              value={String(a[f.key] || '')}
              onChange={(e) => updateAnswer('external', f.key, e.target.value)}
              className="border-2 mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">{f.hint}</p>
          </div>
        ))}
      </div>
      <div>
        <Label className="text-sm mb-2 block">Grass type</Label>
        <div className="flex gap-2">
          <Button
            variant={a.grassType !== 'offcuts' ? 'default' : 'outline'}
            size="sm"
            onClick={() => updateAnswer('external', 'grassType', 'full')}
          >
            Full rolls
          </Button>
          <Button
            variant={a.grassType === 'offcuts' ? 'default' : 'outline'}
            size="sm"
            onClick={() => updateAnswer('external', 'grassType', 'offcuts')}
          >
            Offcuts
          </Button>
        </div>
      </div>
    </div>
  );
}

function KitchenQuestions() {
  const { quoteAnswers, updateAnswer } = useQuoteStore();
  const a = quoteAnswers.kitchen || {};

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-sm mb-3 block font-semibold">Type of Work</Label>
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant={a.fullInstall === true ? 'default' : 'outline'}
            className="h-auto py-4 flex-col"
            onClick={() => updateAnswer('kitchen', 'fullInstall', true)}
          >
            <span className="font-bold">Full Installation</span>
            <span className="text-xs opacity-70">€2,500 base</span>
          </Button>
          <Button
            variant={a.fullInstall === false ? 'default' : 'outline'}
            className="h-auto py-4 flex-col"
            onClick={() => updateAnswer('kitchen', 'fullInstall', false)}
          >
            <span className="font-bold">Itemised</span>
            <span className="text-xs opacity-70">Pick items</span>
          </Button>
        </div>
      </div>

      {a.fullInstall === false && (
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          {[
            { key: 'wallCabinets', label: 'Wall cabinets', hint: '€120 each' },
            { key: 'baseCabinets', label: 'Base cabinets', hint: '€100 each' },
            { key: 'worktop', label: 'Worktop (m)', hint: '€85/m' },
          ].map(f => (
            <div key={f.key}>
              <Label className="text-sm">{f.label}</Label>
            <Input
              type="number"
              value={String(a[f.key] || '')}
              onChange={(e) => updateAnswer('kitchen', f.key, e.target.value)}
              className="border-2 mt-1"
            />
              <p className="text-xs text-muted-foreground mt-1">{f.hint}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function RoomQuestion({ 
  room, 
  answerKey, 
  answer, 
  subtitle,
  children 
}: { 
  room: Room;
  answerKey: string;
  answer: QuoteAnswer;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  const { updateAnswer } = useQuoteStore();
  const area = calcArea(room.length, room.width);

  return (
    <div className="p-4 border-2 rounded-xl border-border">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-foreground">{room.name}</h4>
          <p className="text-sm text-muted-foreground">{subtitle || `${area.toFixed(1)}m²`}</p>
        </div>
        <label className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-all',
          answer.include ? 'border-primary bg-accent' : 'border-border'
        )}>
          <Checkbox
            checked={!!answer.include}
            onCheckedChange={(checked) => updateAnswer(answerKey, 'include', checked)}
          />
          <span className="text-sm font-medium">Include</span>
        </label>
      </div>
      {children}
    </div>
  );
}

function StairsQuestion() {
  const { quoteAnswers, updateAnswer } = useQuoteStore();
  const a = quoteAnswers.flooring_stairs || {};

  return (
    <div className="p-4 border-2 rounded-xl border-border">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-foreground">Stairs</h4>
        <label className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-all',
          a.include ? 'border-primary bg-accent' : 'border-border'
        )}>
          <Checkbox
            checked={!!a.include}
            onCheckedChange={(checked) => updateAnswer('flooring_stairs', 'include', checked)}
          />
          <span className="text-sm font-medium">Include</span>
        </label>
      </div>
      {a.include && (
        <div className="mt-4">
          <Label className="text-sm">Number of steps</Label>
        <Input
          type="number"
          placeholder="13"
          value={String(a.stepCount || '')}
          onChange={(e) => updateAnswer('flooring_stairs', 'stepCount', e.target.value)}
          className="w-24 border-2 mt-1"
        />
        </div>
      )}
    </div>
  );
}
