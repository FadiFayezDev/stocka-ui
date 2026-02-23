"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  PlusIcon,
  Pencil,
  Power,
  Layers,
  Search,
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { GetAllProductCategories } from "@/services/productCategoriesServices";
import CreateDialog from "./actions/CreateDialog";
import { UpdateProductDialog } from "./actions/UpdateDialog"; // تأكد من إنشاء UpdateCategoryDialog لاحقاً
import { CategoryStatusDialog } from "./actions/CategoryStatusDialog";

// --- مكون العنصر الفرعي (CategoryItem) ---
const CategoryItem = ({
  category,
  index,
  direction,
  onCategoryUpdated,
}: {
  category: any;
  index: number;
  direction: "rtl" | "ltr";
  onCategoryUpdated: (updated: any) => void;
}) => {
  const isRtl = direction === "rtl";
  const isActive = category.isActive;
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  return (
    <>
      <Card
      dir={direction}
        className={`group flex flex-row  items-center justify-between p-4 transition-all duration-300 border-border/50 hover:shadow-md hover:border-primary/20
        ${!isActive ? "bg-muted/40 opacity-70" : "bg-card"}`}
      >
        <div
          className={`flex items-center gap-4 ${isRtl ? "flex-row" : "flex-row-reverse"}`}
        >

          <div className={isRtl ? "text-right" : "text-left"}>
            <h3 className="font-bold text-sm text-foreground/90">
              {category.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-red-500"}`}
              />
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
                {isActive
                  ? isRtl
                    ? "نشط"
                    : "Active"
                  : isRtl
                    ? "معطل"
                    : "Inactive"}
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
            className={`h-9 w-9 rounded-full ${isActive ? "hover:bg-orange-500/10 hover:text-orange-500" : "hover:bg-emerald-500/10 hover:text-emerald-500"}`}
            onClick={() => setIsStatusOpen(true)}
          >
            <Power className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      {/* Dialogs */}
      <UpdateProductDialog
        product={category} // تأكد أن الـ Dialog يقبل فئة أو اجعله UpdateCategoryDialog
        isOpen={isUpdateOpen}
        onOpenChange={setIsUpdateOpen}
        onProductUpdated={onCategoryUpdated}
      />

      <CategoryStatusDialog
        category={category}
        isOpen={isStatusOpen}
        onOpenChange={setIsStatusOpen}
        onCategoryUpdated={onCategoryUpdated}
      />
    </>
  );
};

// --- الصفحة الرئيسية ---
export default function ProductCategoryPage() {
  const [productCategories, setProductCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [direction, setDirection] = useState<"rtl" | "ltr">("rtl");
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (typeof document !== "undefined")
      setDirection((document.dir as "rtl" | "ltr") || "rtl");
    fetchProductCategory();
  }, []);

  const fetchProductCategory = () => {
    GetAllProductCategories()
      .then(setProductCategories)
      .catch((err) => 
        err.message.includes("401")
          ? router.replace("/login")
          : toast.error("فشل التحميل"),
      )
      .finally(() => setIsLoading(false));
  };

  const handleCategoryUpdated = (updatedCat: any) => {
    setProductCategories((prev) =>
      prev.map((c) => (c.id === updatedCat.id ? { ...c, ...updatedCat } : c)),
    );
  };

  const handleCategoryCreated = (newCat: any) => {
    setProductCategories((prev) => [newCat, ...prev]);
  };

  // تصفية الفئات بناءً على البحث
  const filteredCategories = productCategories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()),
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
                <Layers className="h-5 w-5 text-primary" />
              </div>
              <h1 className="text-2xl font-black tracking-tight tracking-tighter">
                {isRtl ? "فئات المنتجات" : "Product Categories"}
              </h1>
              <Badge variant="secondary" className="rounded-full font-bold">
                {productCategories.length}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              {isRtl
                ? "تنظيم وتصنيف المنتجات في متجرك"
                : "Organize and classify store products"}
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
                placeholder={isRtl ? "بحث..." : "Search..."}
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
              {isRtl ? "إضافة فئة" : "Add Category"}
            </Button>
          </div>
        </div>
      </header>

      {/* Content Section */}
      <main className="flex-grow min-h-0 p-4 md:p-8">
        <ScrollArea className="h-full">
          {filteredCategories.length > 0 ? (
            <div dir={direction} className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-3 pb-20">
              {filteredCategories.map((category, index) => (
                <CategoryItem
                  key={category.id}
                  category={category}
                  index={index}
                  direction={direction}
                  onCategoryUpdated={handleCategoryUpdated}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-[50vh] text-center opacity-40">
              <div className="p-6 bg-muted rounded-full mb-4">
                <LayoutGrid className="h-12 w-12" />
              </div>
              <h3 className="text-lg font-bold">
                {isRtl ? "لا توجد فئات حالياً" : "No categories found"}
              </h3>
              <p className="text-sm">
                {isRtl
                  ? "ابدأ بإضافة أول فئة لمنتجاتك"
                  : "Start by adding your first product category"}
              </p>
            </div>
          )}
        </ScrollArea>
      </main>

      <CreateDialog
        onCategoryCreated={handleCategoryCreated}
        isOpen={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />
    </div>
  );
}
