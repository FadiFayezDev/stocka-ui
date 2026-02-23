"use client";

import { useEffect, useState, useRef } from "react";
import {
  Pencil,
  ImageIcon,
  Tag,
  BadgeDollarSign,
  ScanBarcode,
  Loader2,
  Save,
  Layers3, // أيقونة الفئات
  PlusIcon,
} from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UpdateProduct } from "@/services/productsServices";
import { GetAllProductCategories } from "@/services/productCategoriesServices"; // تأكد من استيرادها
import { toast } from "sonner";

interface UpdateDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  product: any | null;
  onProductUpdated: (updatedProduct: any) => void;
}

export function UpdateProductDialog({
  isOpen,
  onOpenChange,
  product,
  onProductUpdated,
}: UpdateDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // جلب الفئات وتحديث المعاينة عند الفتح
  useEffect(() => {
    if (isOpen) {
      // 1. جلب الفئات
      GetAllProductCategories()
        .then(setCategories)
        .catch(() => toast.error("فشل في جلب الفئات"));

      // 2. تحديث صورة المعاينة
      if (product?.imageUrl) {
        setImagePreview(product.imageUrl);
      }
    } else {
      setImagePreview(null);
    }
  }, [isOpen, product]);

  if (!product) return null;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      const data = {
        id: product.id,
        categoryId: formData.get("categoryId") as string, // جلب الفئة المختارة
        name: formData.get("name") as string,
        sellingPrice: parseFloat(formData.get("sellingPrice") as string),
        barcode: formData.get("barcode") as string,
        image: formData.get("image") as File | null,
        isActive: formData.get("isActive")?.valueOf() as boolean,
      };

      const result = await UpdateProduct(product.id, data);
      onProductUpdated(result);
      toast.success("تم تحديث بيانات المنتج");
      onOpenChange(false);
    } catch (err) {
      toast.error("حدث خطأ أثناء التحديث");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl bg-background">
        <form action={handleSubmit} className="flex flex-col">
          {/* Header */}
          <div className="bg-blue-600/5 dark:bg-blue-400/5 p-6 border-b border-blue-500/10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-600/20">
                <Pencil className="h-5 w-5" />
              </div>
              <DialogHeader className="text-start">
                <DialogTitle className="text-xl font-bold tracking-tight">
                  تعديل المنتج
                </DialogTitle>
                <DialogDescription className="text-xs opacity-70">
                  أنت الآن تعدل بيانات:{" "}
                  <span className="font-bold text-blue-600">
                    {product.name}
                  </span>
                </DialogDescription>
              </DialogHeader>
            </div>
          </div>

          <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto custom-scrollbar">
            {/* الصورة */}
            <div className="space-y-2.5">
              <Label className="text-xs font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
                <ImageIcon className="h-3.5 w-3.5 text-blue-500" /> صورة المنتج
              </Label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative group cursor-pointer border-2 border-dashed border-muted-foreground/20 hover:border-blue-500/40 hover:bg-blue-50/30 dark:hover:bg-blue-500/5 rounded-2xl transition-all duration-300 flex flex-col items-center justify-center min-h-[140px] overflow-hidden"
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-[120px] rounded-lg object-contain p-2"
                  />
                ) : (
                  <div className="text-center p-4">
                    <PlusIcon className="h-6 w-6 text-muted-foreground/20 mx-auto" />
                    <p className="text-[10px] text-muted-foreground mt-2 font-medium">
                      اضغط لتغيير الصورة
                    </p>
                  </div>
                )}
                <input
                  type="file"
                  name="image"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* الاسم */}
              <div className="md:col-span-2 space-y-2">
                <Label
                  htmlFor="name"
                  className="text-xs font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest"
                >
                  <Tag className="h-3.5 w-3.5 text-blue-500" /> الاسم
                </Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={product.name}
                  className="h-10 border-muted-foreground/20 bg-muted/20 focus:bg-background transition-all"
                  required
                />
              </div>

              {/* الفئة - تم الإضافة هنا */}
              <div className="md:col-span-2 space-y-2">
                <Label className="text-xs font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
                  <Layers3 className="h-3.5 w-3.5 text-blue-500" /> الفئة
                  المختارة
                </Label>
                <Select
                  name="categoryId"
                  defaultValue={product.categoryId}
                  required
                >
                  <SelectTrigger className="h-10 border-muted-foreground/20 bg-muted/20 focus:bg-background">
                    <SelectValue placeholder="اختر الفئة" />
                  </SelectTrigger>
                  <SelectContent className="rtl:text-start">
                    <SelectGroup>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* السعر */}
              <div className="space-y-2">
                <Label
                  htmlFor="sellingPrice"
                  className="text-xs font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest"
                >
                  <BadgeDollarSign className="h-3.5 w-3.5 text-blue-500" /> سعر
                  البيع
                </Label>
                <div className="relative">
                  <Input
                    id="sellingPrice"
                    name="sellingPrice"
                    type="number"
                    step="0.01"
                    defaultValue={product.sellingPrice}
                    className="h-10 border-muted-foreground/20 bg-muted/20 pl-10 font-bold"
                    required
                  />
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-black opacity-30">
                    EGP
                  </span>
                </div>
              </div>

              {/* الباركود */}
              <div className="space-y-2">
                <Label
                  htmlFor="barcode"
                  className="text-xs font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest"
                >
                  <ScanBarcode className="h-3.5 w-3.5 text-blue-500" /> الباركود
                </Label>
                <Input
                  id="barcode"
                  name="barcode"
                  defaultValue={product.barcode}
                  className="h-10 border-muted-foreground/20 bg-muted/20 font-mono text-[13px]"
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <DialogFooter className="p-6 bg-muted/30 border-t border-border flex items-center justify-end gap-3">
            <DialogClose asChild>
              <Button
                type="button"
                variant="ghost"
                className="h-10 px-5 font-bold text-xs"
              >
                تجاهل
              </Button>
            </DialogClose>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-10 px-8 font-bold text-xs bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/10 gap-2 transition-all active:scale-95"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              تحديث البيانات
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
