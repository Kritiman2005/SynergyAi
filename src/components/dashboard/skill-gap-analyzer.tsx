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
  analyzeSkillGaps,
  type AnalyzeSkillGapsOutput,
} from "@/ai/flows/analyze-skill-gaps";
import { fileToDataUri } from "@/lib/utils";
import { BrainCircuit, Sparkles } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

interface SkillGapAnalyzerProps {
  file: File | null;
}

const SkillGapAnalyzer: FC<SkillGapAnalyzerProps> = ({ file }) => {
  const [jobDescription, setJobDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeSkillGapsOutput | null>(null);
  const { toast } = useToast();

  const handleAnalysis = async () => {
    if (!file || !jobDescription.trim()) {
      toast({
        title: "Missing Information",
        description:
          "Please upload the skills dataset and provide a job description.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const skillsDataUri = await fileToDataUri(file);
      const analysisResult = await analyzeSkillGaps({
        skillsDataUri,
        jobDescription,
      });
      setResult(analysisResult);
    } catch (error) {
      console.error("Skill gap analysis failed:", error);
      toast({
        title: "Analysis Failed",
        description:
          "An error occurred while analyzing skill gaps. Please try again.",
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
          <CardTitle>Skills Data Not Found</CardTitle>
          <CardDescription>
            Please upload the skills.csv dataset to enable analysis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BrainCircuit className="h-24 w-24 text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Analyze Skill Gaps</CardTitle>
          <CardDescription>
            Enter a job description to identify skill gaps based on your
            uploaded employee skills data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full gap-4">
            <div className="flex flex-col space-y-2">
              <Label htmlFor="job-description">Job Description</Label>
              <Textarea
                id="job-description"
                placeholder="e.g., Senior Frontend Engineer with React and TypeScript experience..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={10}
                disabled={isLoading}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={handleAnalysis}
            disabled={isLoading || !jobDescription.trim()}
          >
            {isLoading ? "Analyzing..." : "Analyze"}
            <Sparkles className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Analysis Results</CardTitle>
          <CardDescription>
            The identified skill gaps will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          {isLoading && (
            <div className="space-y-3">
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/5" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          )}
          {result && (
            <pre className="whitespace-pre-wrap font-sans text-sm text-foreground">
              {result.skillGaps}
            </pre>
          )}
          {!isLoading && !result && (
            <p>Results will be shown here after analysis.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SkillGapAnalyzer;
