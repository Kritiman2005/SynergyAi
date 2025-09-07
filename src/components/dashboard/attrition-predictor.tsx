"use client";

import type { FC } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { type ChartConfig } from "@/components/ui/chart"
import { Bar, BarChart, XAxis, YAxis } from "recharts";
import { TrendingDown, Users } from "lucide-react";

interface AttritionPredictorProps {
  isDataUploaded: boolean;
}

const chartData = [
  { department: "Sales", risk: 28, lastYear: 22 },
  { department: "Engineering", risk: 15, lastYear: 18 },
  { department: "Marketing", risk: 35, lastYear: 30 },
  { department: "Support", risk: 22, lastYear: 25 },
  { department: "HR", risk: 8, lastYear: 12 },
  { department: "Design", risk: 12, lastYear: 9 },
];

const chartConfig = {
  risk: {
    label: "Predicted Risk %",
    color: "hsl(var(--primary))",
  },
  lastYear: {
    label: "Last Year %",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;

const AttritionPredictor: FC<AttritionPredictorProps> = ({
  isDataUploaded,
}) => {
  if (!isDataUploaded) {
    return (
      <Card className="flex flex-col items-center justify-center h-96 border-dashed">
        <CardHeader className="text-center">
          <CardTitle>Attrition Data Not Found</CardTitle>
          <CardDescription>
            Please upload the attrition.csv dataset to view predictions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <TrendingDown className="h-24 w-24 text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            High-Risk Employees
          </CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">42</div>
          <p className="text-xs text-muted-foreground">
            +15.2% from last month
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Overall Attrition Risk
          </CardTitle>
          <TrendingDown className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">19.5%</div>
          <p className="text-xs text-muted-foreground">
            Projected annual rate
          </p>
        </CardContent>
      </Card>
      <Card className="col-span-1 md:col-span-2 lg:col-span-4">
        <CardHeader>
          <CardTitle>Attrition Risk by Department</CardTitle>
          <CardDescription>
            Predicted risk for the next quarter compared to last year's attrition.
          </CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <XAxis
                dataKey="department"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                tickFormatter={(value) => `${value}%`}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="risk" fill="var(--color-risk)" radius={4} />
              <Bar dataKey="lastYear" fill="var(--color-lastYear)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default AttritionPredictor;
