"use client";

import { useState, useEffect } from "react";
import { EyeOff, Eye, Loader2, Power, X, Layers } from "lucide-react";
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
// افترضت اسم الخدمة بناءً على نمط مشروعك
import { PartialUpdateProductCategory } from "@/services/productCategoriesServices"; 

interface CategoryStatusProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  category: { id: string; name: string; isActive: boolean } | null;
  onCategoryUpdated: (updatedCategory: any) => void;
}

export function CategoryStatusDialog({ 
  isOpen, 
  onOpenChange, 
  category, 
  onCategoryUpdated 
}: CategoryStatusProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [dir, setDir] = useState<"rtl" | "ltr">("rtl");

  useEffect(() => {
    if (typeof document !== "undefined") {
      setDir((document.documentElement.dir as "rtl" | "ltr") || "rtl");
    }
  }, [isOpen]);

  if (!category) return null;

  const isActive = category.isActive;
  const isRtl = dir === "rtl";

  const handleToggleStatus = async () => {
    setIsLoading(true);
    try {
      // إرسال التحديث الجزئي للحالة فقط
      const result = await PartialUpdateProductCategory(category.id, {
        id: category.id,
        isActive: !isActive
      } as any);

      // نمرر النتيجة المحدثة لضمان استجابة الواجهة فوراً
      onCategoryUpdated(result || { ...category, isActive: !isActive });
      
      toast.success(isRtl 
        ? (isActive ? "تم إيقاف الفئة بنجاح" : "تم تنشيط الفئة بنجاح") 
        : (isActive ? "Category deactivated" : "Category activated")
      );
      onOpenChange(false);
    } catch (err) {
      toast.error(isRtl ? "حدث خطأ أثناء التحديث" : "Update failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent 
        className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] !right-auto !bottom-auto sm:max-w-[400px] p-0 overflow-hidden border border-border shadow-2xl bg-background text-foreground transition-all duration-200"
      >
        {/* زر الإغلاق المتكيف */}
        <DialogClose className={`absolute ${isRtl ? 'left-4' : 'right-4'} top-4 rounded-sm opacity-70 hover:opacity-100 transition-opacity z-50`}>
          <X className="h-4 w-4" />
        </DialogClose>

        <div className="flex flex-col w-full">
          
          {/* الهيدر الملون بناءً على الحالة */}
          <div className={`pt-12 pb-8 flex flex-col items-center gap-4 transition-colors duration-500 ${isActive ? 'bg-amber-500/10' : 'bg-emerald-500/10'}`}>
            <div className={`h-20 w-20 rounded-2xl flex items-center justify-center shadow-lg transition-transform hover:scale-105 duration-300 ${isActive ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white'}`}>
               {isActive ? <EyeOff className="h-10 w-10" /> : <Eye className="h-10 w-10" />}
            </div>
            
            <div className="text-center px-6 space-y-1">
              <DialogTitle className="text-xl font-black">
                {isRtl 
                  ? (isActive ? "إيقاف تفعيل الفئة؟" : "إعادة تنشيط الفئة؟") 
                  : (isActive ? "Deactivate Category?" : "Activate Category?")}
              </DialogTitle>
              <DialogDescription className="text-xs font-medium text-muted-foreground leading-relaxed">
                {isRtl 
                  ? "تعطيل الفئة سيؤدي لإخفائها من قوائم الفلترة السريعة." 
                  : "Deactivating this category will hide it from quick filters."}
              </DialogDescription>
            </div>
          </div>

          {/* عرض اسم الفئة الحالي */}
          <div className="px-6 py-6">
             <div className="flex items-center gap-4 p-4 rounded-xl border border-border bg-muted/20">
                <div className="h-12 w-12 rounded-lg bg-background border border-border flex items-center justify-center">
                  <Layers className={`h-6 w-6 ${isActive ? 'text-amber-500' : 'text-emerald-500'}`} />
                </div>
                <div className={`flex-1 overflow-hidden ${isRtl ? 'text-right' : 'text-left'}`}>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest leading-none mb-1">
                       {isRtl ? "اسم الفئة" : "Category Name"}
                    </p>
                    <p className="font-bold text-sm truncate">{category.name}</p>
                </div>
             </div>
          </div>

          {/* الأزرار السفليّة */}
          <div className="p-6 pt-0 grid grid-cols-2 gap-3">
            <DialogClose asChild>
              <Button 
                variant="outline" 
                className="h-11 font-bold rounded-xl border-border hover:bg-muted"
                disabled={isLoading}
              >
                {isRtl ? "تراجع" : "Cancel"}
              </Button>
            </DialogClose>
            
            <Button 
              onClick={handleToggleStatus}
              disabled={isLoading}
              className={`h-11 font-bold rounded-xl gap-2 shadow-lg transition-all active:scale-95 ${
                isActive 
                  ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Power className="h-4 w-4" />
                  <span>{isRtl ? (isActive ? "إيقاف" : "تنشيط") : (isActive ? "Disable" : "Enable")}</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}