import { useMemo, useState } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

type Reminder = {
  id: string;
  crop: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  description: string;
};

const ALL_CROPS = ["Rice", "Tomato", "Onion", "Wheat", "Maize"] as const;

const MOCK_REMINDERS: Reminder[] = [
  { id: "1", crop: "Rice", title: "Nursery Preparation", date: "2025-09-20", description: "Prepare raised beds and soak seeds overnight." },
  { id: "2", crop: "Tomato", title: "Fertilizer Application", date: "2025-09-20", description: "Apply NPK (10-10-10) around root zone, avoid stem contact." },
  { id: "3", crop: "Onion", title: "Irrigation", date: "2025-09-21", description: "Light irrigation in early morning to maintain moisture." },
  { id: "4", crop: "Wheat", title: "Field Tillage", date: "2025-09-22", description: "Second tillage pass to break clods before sowing." },
  { id: "5", crop: "Maize", title: "Pest Scouting", date: "2025-09-22", description: "Scout for fall armyworm, use pheromone traps if needed." },
  { id: "6", crop: "Tomato", title: "Stake & Tie", date: "2025-09-23", description: "Install stakes and tie gently to prevent lodging." },
  { id: "7", crop: "Rice", title: "Transplanting", date: "2025-09-24", description: "Transplant 20–25 day old seedlings at 20x15 cm spacing." },
  { id: "8", crop: "Onion", title: "Weed Control", date: "2025-09-24", description: "Hand weeding between rows; avoid bulb damage." },
];

const CropCalendar = () => {
  const [selectedCrops, setSelectedCrops] = useState<string[]>([]);

  const toggleCrop = (crop: string) => {
    setSelectedCrops((prev) =>
      prev.includes(crop) ? prev.filter((c) => c !== crop) : [...prev, crop]
    );
  };

  const filteredReminders = useMemo(() => {
    if (selectedCrops.length === 0) return MOCK_REMINDERS;
    return MOCK_REMINDERS.filter((r) => selectedCrops.includes(r.crop));
  }, [selectedCrops]);

  const remindersByDate = useMemo(() => {
    const grouping = new Map<string, Reminder[]>();
    for (const reminder of filteredReminders) {
      const list = grouping.get(reminder.date) ?? [];
      list.push(reminder);
      grouping.set(reminder.date, list);
    }
    return Array.from(grouping.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, items]) => ({ date, items: items.sort((x, y) => x.title.localeCompare(y.title)) }));
  }, [filteredReminders]);

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(
      new Date(iso + "T00:00:00")
    );

  return (
    <>
      <Navigation />
      <div className="container mx-auto px-4 py-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Crop Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4 text-sm text-muted-foreground">Select crops to filter reminders. Leave all unchecked to show everything.</div>
            <div className="flex flex-wrap gap-4">
              {ALL_CROPS.map((crop) => {
                const checked = selectedCrops.includes(crop);
                return (
                  <label key={crop} className="flex items-center gap-2 cursor-pointer select-none">
                    <Checkbox checked={checked} onCheckedChange={() => toggleCrop(crop)} />
                    <Badge variant={checked ? "default" : "secondary"}>{crop}</Badge>
                  </label>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[60vh] pr-2">
              <div className="space-y-6">
                {remindersByDate.length === 0 && (
                  <div className="text-sm text-muted-foreground">No reminders for the selected crops.</div>
                )}
                {remindersByDate.map(({ date, items }) => (
                  <div key={date} className="space-y-3">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{formatDate(date)}</div>
                    <div className="space-y-3">
                      {items.map((reminder) => (
                        <div key={reminder.id} className="rounded-md border p-3">
                          <div className="flex items-center justify-between">
                            <div className="font-medium">{reminder.title}</div>
                            <Badge variant="outline">{reminder.crop}</Badge>
                          </div>
                          <div className="mt-1 text-sm text-muted-foreground">{reminder.description}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default CropCalendar;






