"use client";

import { useState } from "react";
import type { FC } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  optimizeShiftSchedules,
  type OptimizeShiftSchedulesOutput,
} from "@/ai/flows/optimize-shift-schedules";
import { fileToDataUri } from "@/lib/utils";
import { CalendarClock, Sparkles } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { Separator } from "../ui/separator";

interface SmartShiftSchedulerProps {
  file: File | null;
}

const SmartShiftScheduler: FC<SmartShiftSchedulerProps> = ({ file }) => {
  const [preferences, setPreferences] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OptimizeShiftSchedulesOutput | null>(
    null
  );
  const { toast } = useToast();

  const handleOptimization = async () => {
    if (!file) {
      toast({
        title: "Missing Data",
        description: "Please upload the shifts dataset first.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const shiftDataUri = await fileToDataUri(file);
      const optimizationResult = await optimizeShiftSchedules({
        shiftDataUri,
        preferences: preferences.trim() || undefined,
      });
      setResult(optimizationResult);
    } catch (error) {
      console.error("Shift optimization failed:", error);
      toast({
        title: "Optimization Failed",
        description:
          "An error occurred during schedule optimization. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!file) {
    return (
      <Card className="flex flex-col items-center justify-center h-96 border-dashed">
        <CardHeader className="text-center">
          <CardTitle>Shifts Data Not Found</CardTitle>
          <CardDescription>
            Please upload the shifts.csv dataset to enable optimization.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CalendarClock className="h-24 w-24 text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Optimize Shift Schedules</CardTitle>
          <CardDescription>
            Enter any scheduling preferences and let AI create an optimized
            schedule that minimizes absenteeism risks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full gap-4">
            <div className="flex flex-col space-y-2">
              <Label htmlFor="preferences">Scheduling Preferences (Optional)</Label>
              <Textarea
                id="preferences"
                placeholder="e.g., No more than 3 consecutive night shifts. Prioritize senior staff for weekend day shifts..."
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                rows={8}
                disabled={isLoading}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleOptimization} disabled={isLoading}>
            {isLoading ? "Optimizing..." : "Optimize Schedule"}
            <Sparkles className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Optimization Results</CardTitle>
          <CardDescription>
            The optimized schedule and risk assessment will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          {isLoading && (
            <div className="space-y-4">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Separator className="my-4" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          )}
          {result && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  Optimized Schedule
                </h3>
                <pre className="whitespace-pre-wrap font-sans bg-muted/50 p-4 rounded-md text-foreground">
                  {result.optimizedSchedule}
                </pre>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  Absenteeism Risk Assessment
                </h3>
                <pre className="whitespace-pre-wrap font-sans bg-muted/50 p-4 rounded-md text-foreground">
                  {result.absenteeismRiskAssessment}
                </pre>
              </div>
            </div>
          )}
          {!isLoading && !result && (
            <p>Results will be shown here after optimization.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SmartShiftScheduler;
