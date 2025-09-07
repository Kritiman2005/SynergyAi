"use client";

import type { FC, ChangeEvent } from "react";
import { CheckCircle2, FileText, UploadCloud } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type DatasetFiles = {
  attrition: File | null;
  skills: File | null;
  shifts: File | null;
};

type DatasetType = keyof DatasetFiles;

interface DatasetUploaderProps {
  files: DatasetFiles;
  onFileChange: (files: DatasetFiles) => void;
}

const datasetMetadata: {
  [key in DatasetType]: { name: string; description: string };
} = {
  attrition: { name: "Attrition Data", description: "(.csv)" },
  skills: { name: "Skills Data", description: "(.csv)" },
  shifts: { name: "Shifts Data", description: "(.csv)" },
};

const DatasetUploader: FC<DatasetUploaderProps> = ({ files, onFileChange }) => {
  const handleFileChange = (
    e: ChangeEvent<HTMLInputElement>,
    type: DatasetType
  ) => {
    if (e.target.files && e.target.files[0]) {
      onFileChange({ ...files, [type]: e.target.files[0] });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <FileText className="h-5 w-5" />
          <span>Datasets</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          Upload your HR datasets to begin analysis.
        </p>
        <ul className="space-y-3">
          {(Object.keys(files) as DatasetType[]).map((type) => (
            <li key={type}>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3 truncate">
                  <div
                    className={cn(
                      "h-8 w-8 rounded-full flex items-center justify-center shrink-0",
                      files[type]
                        ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {files[type] ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <UploadCloud className="h-5 w-5" />
                    )}
                  </div>
                  <div className="truncate">
                    <p className="font-medium truncate">
                      {datasetMetadata[type].name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {files[type]?.name || datasetMetadata[type].description}
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline" asChild>
                  <label htmlFor={`file-upload-${type}`}>
                    {files[type] ? "Change" : "Upload"}
                    <input
                      id={`file-upload-${type}`}
                      type="file"
                      accept=".csv"
                      className="sr-only"
                      onChange={(e) => handleFileChange(e, type)}
                    />
                  </label>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default DatasetUploader;
