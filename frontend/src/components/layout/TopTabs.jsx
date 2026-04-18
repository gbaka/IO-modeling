import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TopTabs() {
  return (
    <div className="flex justify-center w-full">
      <Tabs defaultValue="graph">
        <TabsList className="w-auto">
          <TabsTrigger value="graph">Graph</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}