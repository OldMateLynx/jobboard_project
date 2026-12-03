import { Bookmark } from "lucide-react";

type SaveButtonProps= {
    saved: boolean;
    onToggle: () => void;
};

export default function SaveButton({ saved, onToggle }: SaveButtonProps){
    return(
        <button
            type="button"
            onClick={onToggle}
            aria-pressed={saved}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-lg cursor-pointer transition-colors ${
                saved
                ? "border-yellow-500 bg-yellow-300 text-gray-900"
                : "border-gray-400 bg-white text-gray-700 hover:bg-gray-50"
            }`}
        >
            <Bookmark className="h-5 w-5" fill={saved? "currentColor" : "none"} />
            {saved ? "Saved" : "Save"}

        </button>
    )
}