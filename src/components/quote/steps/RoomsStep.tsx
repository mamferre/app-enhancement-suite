import { useState } from 'react';
import { Ruler, Plus, X, ChevronRight, ChevronLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuoteStore, calcArea } from '@/lib/store';
import { toast } from 'sonner';

export function RoomsStep() {
  const { 
    selectedProject, projectRooms, 
    addRoom, removeRoom, saveRooms, setCurrentStep 
  } = useQuoteStore();
  
  const [name, setName] = useState('');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [ceilingHeight, setCeilingHeight] = useState('2.4');

  const handleAddRoom = () => {
    if (!name.trim() || !length || !width) {
      toast.error('Please fill in all room details');
      return;
    }
    
    addRoom({
      name: name.trim(),
      length: parseFloat(length),
      width: parseFloat(width),
      ceilingHeight: parseFloat(ceilingHeight) || 2.4,
    });
    
    setName('');
    setLength('');
    setWidth('');
    setCeilingHeight('2.4');
    toast.success('Room added!');
  };

  const handleContinue = () => {
    if (projectRooms.length === 0) {
      toast.error('Please add at least one room');
      return;
    }
    saveRooms();
    setCurrentStep(4);
  };

  const presetRooms = [
    { name: 'Living Room', length: 5.0, width: 4.0 },
    { name: 'Kitchen', length: 4.0, width: 3.5 },
    { name: 'Bedroom', length: 4.0, width: 3.5 },
    { name: 'Bathroom', length: 2.5, width: 2.0 },
    { name: 'Hallway', length: 6.0, width: 1.2 },
  ];

  const handleQuickAdd = (preset: typeof presetRooms[0]) => {
    addRoom({
      name: preset.name,
      length: preset.length,
      width: preset.width,
      ceilingHeight: 2.4,
    });
    toast.success(`${preset.name} added!`);
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Define the rooms</h2>
        <p className="text-muted-foreground">{selectedProject?.address}</p>
      </div>

      {/* Added Rooms */}
      {projectRooms.length > 0 && (
        <div className="space-y-3 mb-6">
          {projectRooms.map((room) => (
            <Card key={room.id} className="border-border">
              <CardContent className="py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Home className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{room.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {room.length}m × {room.width}m = {calcArea(room.length, room.width).toFixed(1)}m²
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeRoom(room.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <X className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
          
          <div className="p-3 bg-muted rounded-lg text-center">
            <p className="text-sm font-medium text-foreground">
              Total Area: {projectRooms.reduce((sum, r) => sum + calcArea(r.length, r.width), 0).toFixed(1)}m²
            </p>
          </div>
        </div>
      )}

      {/* Quick Add Presets */}
      <div className="mb-6">
        <Label className="text-sm font-semibold text-foreground mb-3 block">Quick Add</Label>
        <div className="flex flex-wrap gap-2">
          {presetRooms.map((preset) => (
            <Button
              key={preset.name}
              variant="outline"
              size="sm"
              onClick={() => handleQuickAdd(preset)}
              className="border-border hover:border-primary hover:bg-accent"
            >
              + {preset.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Add Custom Room */}
      <Card className="border-2 border-dashed border-border bg-secondary/30">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add Room
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="col-span-2 md:col-span-1 space-y-2">
              <Label>Room Name</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Living Room"
                className="border-2 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1">
                <Ruler className="w-3 h-3" />
                Length (m)
              </Label>
              <Input
                type="number"
                step="0.1"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                placeholder="5.0"
                className="border-2 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1">
                <Ruler className="w-3 h-3" />
                Width (m)
              </Label>
              <Input
                type="number"
                step="0.1"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                placeholder="4.0"
                className="border-2 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label>Ceiling (m)</Label>
              <Input
                type="number"
                step="0.1"
                value={ceilingHeight}
                onChange={(e) => setCeilingHeight(e.target.value)}
                className="border-2 focus:border-primary"
              />
            </div>
          </div>
          
          <Button 
            onClick={handleAddRoom}
            variant="secondary"
            className="w-full font-semibold"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Room
          </Button>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex gap-4 mt-6">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(2)}
          className="flex-1 border-2"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button 
          onClick={handleContinue}
          disabled={projectRooms.length === 0}
          className="flex-1 bg-primary hover:bg-primary/90 disabled:opacity-50"
        >
          Continue
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
