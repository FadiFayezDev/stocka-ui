"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Loader2,
  Layers,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreateProductCategory } from "@/services/productCategoriesServices";
import { productCategorySchema } from "@/components/schemas/productCategorySchema";
import { useRouter } from "next/navigation";

interface CreateCategoryProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onCategoryCreated: (newCategory: any) => void;
}

export default function CreateCategoryDialog({
  isOpen,
  onOpenChange,
  onCategoryCreated,
}: CreateCategoryProps) {
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [dir, setDir] = useState<"rtl" | "ltr">("rtl");
  const router = useRouter();

  useEffect(() => {
    if (typeof document !== "undefined") {
      setDir((document.documentElement.dir as "rtl" | "ltr") || "rtl");
    }
  }, [isOpen]);

  const isRtl = dir === "rtl";

  const handleSubmit = async (formData: FormData) => {
    if (!name.trim()) return;

    const data = {
      brandId: localStorage.getItem("currentBrand") || "",
      name: formData.get("name") as string,
    };

    console.log("Data:", data);

    const result = productCategorySchema.safeParse(data);
    if (!result.success) {
      toast.error("يرجى التأكد من صحة البيانات المدخلة");
      return;
    }

    setIsLoading(true);
    try {
      await CreateProductCategory(data)
        .then(onCategoryCreated)
        .catch((err) =>
          err.message.includes("401")
            ? router.replace("/login")
            : toast.error("فشل اضافة الفئة"),
        )
        .finally(() => setIsLoading(false));

      toast.success(
        isRtl ? "تمت إضافة الفئة بنجاح" : "Category created successfully",
        {
          icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
        },
      );
      setName("");
      onOpenChange(false);
    } catch (error) {
      toast.error(
        isRtl ? "حدث خطأ أثناء الإضافة" : "Failed to create category",
        {
          icon: <AlertCircle className="h-4 w-4 text-destructive" />,
        },
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px] p-0 overflow-hidden border-none shadow-2xl bg-background transition-all">
        {/* تصميم الرأس (Header) - عصري مع تدرج خفيف */}
        <div className="relative h-32 bg-gradient-to-br from-primary/10 via-primary/5 to-background flex items-center justify-center border-b border-border/50">
          <div className="absolute top-4 right-4 left-4 flex justify-between items-start pointer-events-none">
            <div
              className={`p-2 rounded-xl bg-background shadow-sm border border-border/50 transition-transform duration-500 ${name ? "rotate-12 scale-110" : ""}`}
            >
              <Layers
                className={`h-6 w-6 ${name ? "text-primary" : "text-muted-foreground"}`}
              />
            </div>
            <DialogClose className="pointer-events-auto h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm border border-border/50 flex items-center justify-center hover:bg-background transition-colors">
              <X className="h-4 w-4" />
            </DialogClose>
          </div>

          <div className="text-center space-y-1 mt-6">
            <DialogTitle className="text-2xl font-black tracking-tight uppercase italic">
              {isRtl ? "فئة جديدة" : "New Category"}
            </DialogTitle>
            <DialogDescription className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground opacity-70">
              {isRtl ? "إضافة تصنيف جديد لمنتجاتك" : "Add a new classification"}
            </DialogDescription>
          </div>
        </div>

        {/* محتوى الـ Form */}
        <form action={handleSubmit} className="p-8 space-y-8">
          <div className="space-y-3">
            <div
              className={`flex items-center justify-between ${isRtl ? "flex-row" : "flex-row-reverse"}`}
            >
              <Label
                htmlFor="name"
                className="text-[11px] font-black uppercase text-muted-foreground tracking-wider"
              >
                {isRtl ? "اسم الفئة" : "Category Name"}
              </Label>
              {name.length > 0 && (
                <span className="text-[10px] font-mono text-primary animate-pulse italic">
                  typing...
                </span>
              )}
            </div>

            <div className="relative group">
              <Input
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  isRtl
                    ? "مثال: إلكترونيات، ملابس..."
                    : "e.g. Electronics, Fashion..."
                }
                className={`h-14 bg-muted/30 border-none focus-visible:ring-2 focus-visible:ring-primary/20 text-base font-bold transition-all placeholder:text-muted-foreground/40 ${isRtl ? "text-right" : "text-left"}`}
                required
                autoFocus
              />
              <div className="absolute bottom-0 left-0 h-[2px] bg-primary transition-all duration-300 w-0 group-focus-within:w-full" />
            </div>
          </div>

          {/* الأزرار */}
          <div
            className={`flex items-center gap-3 pt-2 ${isRtl ? "flex-row-reverse" : "flex-row"}`}
          >
            <DialogClose asChild>
              <Button
                type="button"
                variant="ghost"
                className="flex-1 h-12 font-bold rounded-2xl hover:bg-muted"
              >
                {isRtl ? "إلغاء" : "Cancel"}
              </Button>
            </DialogClose>

            <Button
              type="submit"
              disabled={isLoading || !name.trim()}
              className="flex-[2] h-12 font-black rounded-2xl bg-primary shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all active:scale-95 gap-2"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Plus className="h-5 w-5" />
                  <span>{isRtl ? "إنشاء الآن" : "Create Now"}</span>
                </>
              )}
            </Button>
          </div>
        </form>

        {/* فوتر جمالي بسيط */}
        <div className="bg-muted/20 p-4 border-t border-border/50 flex justify-center">
          <p className="text-[9px] font-bold text-muted-foreground/50 uppercase tracking-[0.3em]">
            Inventory Management System v2.0
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
