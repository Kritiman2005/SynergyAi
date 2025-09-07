"use client";

import { useState } from "react";
import type { FC } from "react";
import {
  BarChart,
  BrainCircuit,
  CalendarClock,
} from "lucide-react";

import { Icons } from "@/components/icons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DatasetUploader, {
  type DatasetFiles,
} from "@/components/dashboard/dataset-uploader";
import AttritionPredictor from "@/components/dashboard/attrition-predictor";
import SkillGapAnalyzer from "@/components/dashboard/skill-gap-analyzer";
import SmartShiftScheduler from "@/components/dashboard/smart-shift-scheduler";

const DashboardPage: FC = () => {
  const [files, setFiles] = useState<DatasetFiles>({
    attrition: null,
    skills: null,
    shifts: null,
  });

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r bg-card sm:flex">
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <Icons.logo className="h-6 w-6 text-primary" />
          <span className="font-semibold text-lg">SynergyAI</span>
        </div>
        <div className="flex-1 overflow-auto py-4">
          <div className="px-4">
            <DatasetUploader files={files} onFileChange={setFiles} />
          </div>
        </div>
      </aside>
      <main className="flex flex-1 flex-col sm:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
          <h1 className="text-xl font-semibold">Dashboard</h1>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
          <Tabs defaultValue="attrition">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 sm:w-auto">
              <TabsTrigger value="attrition">
                <BarChart className="mr-2 h-4 w-4" />
                Attrition Predictor
              </TabsTrigger>
              <TabsTrigger value="skills">
                <BrainCircuit className="mr-2 h-4 w-4" />
                Skill Gap Analyzer
              </TabsTrigger>
              <TabsTrigger value="shifts">
                <CalendarClock className="mr-2 h-4 w-4" />
                Smart Shift Scheduler
              </TabsTrigger>
            </TabsList>
            <TabsContent value="attrition" className="mt-4">
              <AttritionPredictor isDataUploaded={!!files.attrition} />
            </TabsContent>
            <TabsContent value="skills" className="mt-4">
              <SkillGapAnalyzer file={files.skills} />
            </TabsContent>
            <TabsContent value="shifts" className="mt-4">
              <SmartShiftScheduler file={files.shifts} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
