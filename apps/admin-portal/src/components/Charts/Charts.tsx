
import { Card, CardContent } from "@/components/ui/card";

export const Charts = () => {
  return (
    <div className="grid h-70 w-full grid-cols-3 gap-2 rounded-sm te text-[#0F172A]">
      <Card className="col-span-2 rounded-sm border-0 bg-[#E2E8F0] py-0 shadow-none">
        <CardContent className="flex h-full items-center justify-center p-0 text-2xl font-bold">
        1
        </CardContent>
      </Card>
      <Card className="rounded-sm border-0 bg-[#E2E8F0] py-0 shadow-none">
        <CardContent className="flex h-full items-center justify-center p-0 text-2xl font-bold">
        2
        </CardContent>
      </Card>
    </div>
  );
};
