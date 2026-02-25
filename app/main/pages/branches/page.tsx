"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  PlusIcon,
  Pencil,
  Trash2,
  GitBranch,
  Search,
  LayoutGrid,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { GetAllBranches } from "@/services/branchServices";
import { BranchDto } from "@/components/models/Branch";
import CreateDialog from "./actions/CreateDialog";
import { UpdateDialog } from "./actions/UpdateDialog";
import { DeleteDialog } from "./actions/DeleteDialog";

// --- Branch Item Component ---
const BranchItem = ({
  branch,
  index,
  direction,
  onBranchUpdated,
  onBranchDeleted,
}: {
  branch: BranchDto;
  index: number;
  direction: "rtl" | "ltr";
  onBranchUpdated: (updated: BranchDto) => void;
  onBranchDeleted: (id: string) => void;
}) => {
  const isRtl = direction === "rtl";
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <>
      <Card
        dir={direction}
        className={`group flex flex-row items-center justify-between p-4 transition-all duration-300 border-border/50 hover:shadow-md hover:border-primary/20 bg-card`}
      >
        <div className={`flex items-center gap-4 ${isRtl ? "flex-row" : "flex-row-reverse"}`}>
          <div className={isRtl ? "text-right" : "text-left"}>
            <h3 className="font-bold text-sm text-foreground/90">
              {branch.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <GitBranch className="h-3 w-3 text-primary/70" />
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
                {isRtl ? "فرع" : "Branch"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-full hover:bg-blue-500/10 hover:text-blue-500"
            onClick={() => setIsUpdateOpen(true)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={`h-9 w-9 rounded-full hover:bg-red-500/10 hover:text-red-500`}
            onClick={() => setIsDeleteOpen(true)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      {/* Dialogs */}
      <UpdateDialog
        branch={branch}
        isOpen={isUpdateOpen}
        onOpenChange={setIsUpdateOpen}
        onBranchUpdated={onBranchUpdated}
      />

      <DeleteDialog
        branch={branch}
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onBranchDeleted={onBranchDeleted}
      />
    </>
  );
};

// --- Main Page ---
export default function BranchesPage() {
  const [branches, setBranches] = useState<BranchDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [direction, setDirection] = useState<"rtl" | "ltr">("rtl");
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (typeof document !== "undefined")
      setDirection((document.dir as "rtl" | "ltr") || "rtl");
    fetchBranches();
  }, []);

  const fetchBranches = () => {
    GetAllBranches()
      .then(setBranches)
      .catch((err) =>
        err.message.includes("401")
          ? router.replace("/login")
          : toast.error(direction === "rtl" ? "فشل التحميل" : "Failed to load"),
      )
      .finally(() => setIsLoading(false));
  };

  const handleBranchUpdated = (updatedBranch: BranchDto) => {
    setBranches((prev) =>
      prev.map((b) => (b.id === updatedBranch.id ? { ...b, ...updatedBranch } : b)),
    );
  };

  const handleBranchCreated = (newBranch: BranchDto) => {
    setBranches((prev) => [newBranch, ...prev]);
  };

  const handleBranchDeleted = (id: string) => {
    setBranches((prev) => prev.filter((b) => b.id !== id));
  };

  const filteredBranches = branches.filter((branch) =>
    branch.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  if (isLoading) return null;

  const isRtl = direction === "rtl";

  return (
    <div className="flex flex-col h-screen w-full bg-[#fbfbfc] dark:bg-background overflow-hidden">
      {/* Header Section */}
      <header className="p-6 md:p-8 bg-background border-b shrink-0">
        <div
          className={`flex flex-col md:flex-row md:items-center justify-between gap-4 ${isRtl ? "md:flex-row" : "md:flex-row-reverse"}`}
        >
          <div className={isRtl ? "text-right" : "text-left"}>
            <div className="flex items-center gap-2 mb-1">
              <div className="p-2 bg-primary/10 rounded-lg">
                <GitBranch className="h-5 w-5 text-primary" />
              </div>
              <h1 className="text-2xl font-black tracking-tight tracking-tighter">
                {isRtl ? "فروع الشركة" : "Company Branches"}
              </h1>
              <Badge variant="secondary" className="rounded-full font-bold">
                {branches.length}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              {isRtl
                ? "إدارة وتوزيع فروع شركتك بمرونة"
                : "Manage and distribute your company branches flexibly"}
            </p>
          </div>

          <div
            className={`flex items-center gap-3 ${isRtl ? "flex-row" : "flex-row-reverse"}`}
          >
            <div className="relative w-64 hidden md:block">
              <Search
                className={`absolute top-2.5 ${isRtl ? "left-3" : "right-3"} h-4 w-4 text-muted-foreground`}
              />
              <Input
                placeholder={isRtl ? "بحث عن فرع..." : "Search branch..."}
                className={`${isRtl ? "pr-3 pl-10" : "pl-3 pr-10"} h-10 bg-muted/50 border-none focus-visible:ring-1`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button
              onClick={() => setIsCreateDialogOpen(true)}
              className="h-10 px-6 gap-2 font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]"
            >
              <PlusIcon className="h-4 w-4" />
              {isRtl ? "لإضافة فرع جديد" : "Add Branch"}
            </Button>
          </div>
        </div>
      </header>

      {/* Content Section */}
      <main className="flex-grow min-h-0 p-4 md:p-8">
        <ScrollArea className="h-full">
          {filteredBranches.length > 0 ? (
            <div dir={direction} className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-3 pb-20">
              {filteredBranches.map((branch, index) => (
                <BranchItem
                  key={branch.id}
                  branch={branch}
                  index={index}
                  direction={direction}
                  onBranchUpdated={handleBranchUpdated}
                  onBranchDeleted={handleBranchDeleted}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-[50vh] text-center opacity-40">
              <div className="p-6 bg-muted rounded-full mb-4">
                <LayoutGrid className="h-12 w-12" />
              </div>
              <h3 className="text-lg font-bold">
                {isRtl ? "لا توجد فروع حالياً" : "No branches found"}
              </h3>
              <p className="text-sm">
                {isRtl
                  ? "ابدأ بإضافة أول فرع للشركة"
                  : "Start by adding the first branch of the company"}
              </p>
            </div>
          )}
        </ScrollArea>
      </main>

      <CreateDialog
        onBranchCreated={handleBranchCreated}
        isOpen={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />
    </div>
  );
}
