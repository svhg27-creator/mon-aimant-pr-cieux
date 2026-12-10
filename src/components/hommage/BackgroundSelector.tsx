import { useHommageStore, BACKGROUNDS } from "@/stores/hommageStore";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

export function BackgroundSelector() {
  const { background, setBackground, backgroundOpacity, setBackgroundOpacity } =
    useHommageStore();

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">Fond du recto</p>
      <div className="grid grid-cols-7 gap-2">
        {BACKGROUNDS.map((bg, i) => (
          <button
            key={i}
            onClick={() => setBackground(bg)}
            title={bg === null ? "Blanc" : `Fond ${i}`}
            className={cn(
              "w-full aspect-square rounded-full border-2 transition-all overflow-hidden",
              background === bg
                ? "border-primary ring-2 ring-primary/40 scale-110"
                : "border-border hover:border-primary/50",
            )}
          >
            {bg === null ? (
              <div className="w-full h-full bg-white rounded-full" />
            ) : (
              <img src={bg} alt={`Fond ${i}`} className="w-full h-full object-cover rounded-full" />
            )}
          </button>
        ))}
      </div>

      {background && (
        <div className="space-y-1 pt-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Transparence du fond</span>
            <span>{Math.round((1 - backgroundOpacity) * 100)}%</span>
          </div>
          <Slider
            value={[1 - backgroundOpacity]}
            min={0}
            max={0.95}
            step={0.05}
            onValueChange={([v]) => setBackgroundOpacity(1 - v)}
          />
        </div>
      )}
    </div>
  );
}
