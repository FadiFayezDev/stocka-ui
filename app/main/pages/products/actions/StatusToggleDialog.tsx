"use client";

import { useState, useEffect } from "react";
import { EyeOff, Eye, Loader2, Power, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PartialUpdateProduct } from "@/services/productsServices";

interface StatusDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
  onProductUpdated: (updatedProduct: any) => void;
}

export function StatusToggleDialog({
  isOpen,
  onOpenChange,
  product,
  onProductUpdated,
}: StatusDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [dir, setDir] = useState<"rtl" | "ltr">("rtl");

  // اكتشاف اتجاه اللغة تلقائياً
  useEffect(() => {
    const currentDir = document.documentElement.dir as "rtl" | "ltr";
    setDir(currentDir || "rtl");
  }, [isOpen]);

  if (!product) return null;
  const isActive = product.isActive;
  const isRtl = dir === "rtl";

  // داخل StatusToggleDialog.tsx
  const handleToggleStatus = async () => {
    setIsLoading(true);
    try {
      // إرسال الطلب للسيرفر
      const result = await PartialUpdateProduct(product.id, {
        id: product.id,
        isActive: !isActive, // الحالة الجديدة
      } as any);

      console.log("الصورة", product.imageUrl)

      // ملاحظة هامة: إذا كان الـ API يعيد رسالة نجاح فقط وليس كائن المنتج
      // نمرر كائن مدمج يدوياً لضمان تحديث الواجهة
      // استخدم
      const updatedData = {
        ...product,
        ...(result ?? {}),
        isActive: !isActive,
      };
      console.log("الصورة", updatedData)

      onProductUpdated(updatedData);

      toast.success(isRtl ? "تم التحديث بنجاح" : "Updated successfully");
      onOpenChange(false);
    } catch (err) {
      toast.error(isRtl ? "فشل التحديث" : "Update failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] !right-auto !bottom-auto sm:max-w-[420px] p-0 overflow-hidden border border-border shadow-2xl bg-background text-foreground transition-all duration-200">
        {/* زر الإغلاق - يتكيف مع الاتجاه */}
        <DialogClose
          className={`absolute ${isRtl ? "left-4" : "right-4"} top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100`}
        >
          <X className="h-4 w-4" />
        </DialogClose>

        <div
          className={`flex flex-col w-full ${isRtl ? "text-right" : "text-left"}`}
        >
          {/* الهيدر - ألوان متكيفة مع الثيم */}
          <div
            className={`pt-12 pb-8 flex flex-col items-center gap-5 transition-colors duration-500 ${isActive ? "bg-orange-500/10" : "bg-emerald-500/10"}`}
          >
            <div
              className={`h-24 w-24 rounded-[2rem] flex items-center justify-center shadow-xl ${isActive ? "bg-orange-500 text-white" : "bg-emerald-500 text-white"}`}
            >
              {isActive ? (
                <EyeOff className="h-12 w-12" />
              ) : (
                <Eye className="h-12 w-12" />
              )}
            </div>

            <div className="space-y-2 text-center px-6">
              <DialogTitle className="text-2xl font-black tracking-tight">
                {isRtl
                  ? isActive
                    ? "تعطيل العرض؟"
                    : "تنشيط العرض؟"
                  : isActive
                    ? "Deactivate View?"
                    : "Activate View?"}
              </DialogTitle>
              <DialogDescription className="text-sm font-medium text-muted-foreground leading-relaxed">
                {isRtl
                  ? isActive
                    ? "سيختفي المنتج مؤقتاً من قوائم البيع."
                    : "سيعود المنتج للظهور لعملائك الآن."
                  : isActive
                    ? "Product will be hidden from sales lists."
                    : "Product will reappear to your customers."}
              </DialogDescription>
            </div>
          </div>

          {/* كرت المعاينة - يتكيف مع الثيم (Border & Muted Background) */}
          <div className="px-8 py-4">
            <div
              className={`flex items-center gap-4 p-4 rounded-2xl border border-border bg-muted/30 ${isRtl ? "flex-row" : "flex-row-reverse text-right"}`}
            >
              <div className="h-16 w-16 rounded-xl bg-card border border-border flex-shrink-0 p-1.5 shadow-sm">
                <img
                  src={product.imageUrl}
                  alt=""
                  className={`h-full w-full object-contain ${isActive ? "grayscale opacity-50" : ""}`}
                />
              </div>
              <div
                className={`flex-1 overflow-hidden ${isRtl ? "text-right" : "text-left"}`}
              >
                <p className="font-bold text-sm truncate text-wrap">
                  {product.name}
                </p>
                <div
                  className={`flex items-center gap-2 mt-1 ${isRtl ? "justify-start" : "justify-end"}`}
                >
                  <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest font-mono">
                    ID: {product.id.slice(-8)}
                  </p>
                  <div
                    className={`h-2 w-2 rounded-full ${isActive ? "bg-orange-500" : "bg-emerald-500"}`}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* الأزرار - تتكيف مع الثيم واللغة */}
          <div
            className={`p-8 pt-4 grid grid-cols-2 gap-4 bg-muted/20 border-t border-border`}
          >
            <DialogClose asChild>
              <Button
                variant="outline"
                className="h-12 font-bold rounded-xl border-border bg-background hover:bg-muted"
                disabled={isLoading}
              >
                {isRtl ? "إلغاء" : "Cancel"}
              </Button>
            </DialogClose>

            <Button
              onClick={handleToggleStatus}
              disabled={isLoading}
              className={`h-12 font-black rounded-xl gap-2 shadow-lg transition-all active:scale-95 ${
                isActive
                  ? "bg-orange-600 hover:bg-orange-700 text-white"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white"
              }`}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Power className="h-4 w-4" />
              )}
              <span>
                {isRtl
                  ? isActive
                    ? "إيقاف"
                    : "تنشيط"
                  : isActive
                    ? "Disable"
                    : "Enable"}
              </span>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
