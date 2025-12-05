import { useState, useMemo } from 'react';
import { Leaf, Info, ChevronDown, ChevronUp, ExternalLink, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { calculateSEAIGrants, formatCurrency, SEAIGrantSummary, GrantCalculation } from '@/lib/seaiGrants';

interface SEAIGrantCalculatorProps {
  selectedTaskIds: string[];
}

export function SEAIGrantCalculator({ selectedTaskIds }: SEAIGrantCalculatorProps) {
  const [isPreBonusHome, setIsPreBonusHome] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  
  const grantSummary: SEAIGrantSummary = useMemo(() => {
    return calculateSEAIGrants(selectedTaskIds, isPreBonusHome);
  }, [selectedTaskIds, isPreBonusHome]);
  
  if (grantSummary.eligibleGrants.length === 0) {
    return null;
  }
  
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'insulation': return 'bg-amber-500/20 text-amber-700 border-amber-300';
      case 'heating': return 'bg-red-500/20 text-red-700 border-red-300';
      case 'solar': return 'bg-yellow-500/20 text-yellow-700 border-yellow-300';
      case 'windows': return 'bg-blue-500/20 text-blue-700 border-blue-300';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };
  
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'insulation': return '🏠';
      case 'heating': return '🔥';
      case 'solar': return '☀️';
      case 'windows': return '🪟';
      default: return '📋';
    }
  };

  return (
    <Card className="border-green-200 bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20 dark:border-green-800">
      <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
        <CardHeader className="pb-3">
          <CollapsibleTrigger className="w-full">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <CardTitle className="text-lg text-green-800 dark:text-green-200">
                    SEAI Grant Eligibility
                  </CardTitle>
                  <p className="text-sm text-green-600 dark:text-green-400">
                    {grantSummary.eligibleGrants.length} grant{grantSummary.eligibleGrants.length !== 1 ? 's' : ''} available
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                    {formatCurrency(grantSummary.totalGrantAmount)}
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400">
                    potential savings
                  </p>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-green-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-green-600" />
                )}
              </div>
            </div>
          </CollapsibleTrigger>
        </CardHeader>
        
        <CollapsibleContent>
          <CardContent className="pt-0 space-y-4">
            {/* Pre-2006 Home Toggle */}
            <div className="flex items-center justify-between p-3 bg-white/60 dark:bg-black/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-2">
                <Label htmlFor="pre-bonus" className="text-sm font-medium text-foreground">
                  Home built before 2006
                </Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="w-4 h-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p>Homes built before 2006 may qualify for a 20% bonus on eligible grants under the SEAI One Stop Shop scheme.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Switch
                id="pre-bonus"
                checked={isPreBonusHome}
                onCheckedChange={setIsPreBonusHome}
              />
            </div>
            
            {/* Grant List */}
            <div className="space-y-3">
              {grantSummary.eligibleGrants.map((grantCalc: GrantCalculation) => (
                <div
                  key={grantCalc.grant.id}
                  className="p-3 bg-white/80 dark:bg-black/30 rounded-lg border border-green-100 dark:border-green-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{getCategoryIcon(grantCalc.grant.category)}</span>
                        <span className="font-medium text-foreground">{grantCalc.grant.name}</span>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getCategoryColor(grantCalc.grant.category)}`}
                        >
                          {grantCalc.grant.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {grantCalc.grant.description}
                      </p>
                      {grantCalc.grant.requirements && (
                        <div className="space-y-1">
                          {grantCalc.grant.requirements.map((req, idx) => (
                            <div key={idx} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <CheckCircle2 className="w-3 h-3 text-green-500" />
                              <span>{req}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-700 dark:text-green-300">
                        {formatCurrency(grantCalc.totalAmount)}
                      </p>
                      {grantCalc.bonusAmount > 0 && (
                        <p className="text-xs text-green-600">
                          +{formatCurrency(grantCalc.bonusAmount)} bonus
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Summary */}
            <div className="p-4 bg-green-100/50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-green-700 dark:text-green-300">Base grant amount</span>
                <span className="font-medium text-green-800 dark:text-green-200">
                  {formatCurrency(grantSummary.totalBaseGrant)}
                </span>
              </div>
              {grantSummary.totalBonusAmount > 0 && (
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-green-700 dark:text-green-300">One Stop Shop bonus (20%)</span>
                  <span className="font-medium text-green-800 dark:text-green-200">
                    +{formatCurrency(grantSummary.totalBonusAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-center pt-2 border-t border-green-300 dark:border-green-700">
                <span className="font-semibold text-green-800 dark:text-green-200">Total potential grant</span>
                <span className="text-xl font-bold text-green-700 dark:text-green-300">
                  {formatCurrency(grantSummary.totalGrantAmount)}
                </span>
              </div>
            </div>
            
            {/* SEAI Link */}
            <a
              href="https://www.seai.ie/grants/home-energy-grants/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-2 text-sm text-green-700 dark:text-green-300 hover:text-green-800 dark:hover:text-green-200 hover:bg-green-100/50 dark:hover:bg-green-900/30 rounded-lg transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              View full SEAI grant information
            </a>
            
            {/* Disclaimer */}
            <p className="text-xs text-muted-foreground text-center">
              Grant amounts are indicative and subject to SEAI terms. Final eligibility depends on property assessment and installer certification.
            </p>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
