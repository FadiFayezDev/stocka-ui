"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { 
  PlusIcon, 
  ImageIcon, 
  Tag, 
  BadgeDollarSign, 
  PackagePlus, 
  X,
  Loader2,
  ScanBarcode
} from "lucide-react";

import { productSchema } from "@/components/schemas/productSchema";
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

import { CreateProduct } from "@/services/productsServices";
import { GetAllProductCategories } from "@/services/productCategoriesServices";

interface CreateDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onProductCreated: (product: any) => void;
}

export default function CreateProductDialog({ isOpen, onOpenChange, onProductCreated }: CreateDialogProps) {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      GetAllProductCategories()
        .then(setCategories)
        .catch((err) => {
          if (err.message?.includes("401")) router.replace("/login");
          else toast.error("حدث خطأ أثناء جلب الفئات");
        });
    } else {
      // إعادة تعيين المعاينة عند قفل الدايلوج
      setImagePreview(null);
    }
  }, [isOpen, router]);

  // معالجة معاينة الصورة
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
        brandId: localStorage.getItem("currentBrand") || "",
        categoryId: formData.get("categoryId") as string,
        name: formData.get("name") as string,
        sellingPrice: parseFloat(formData.get("sellingPrice") as string),
        barcode: formData.get("barcode") as string,
        image: formData.get("image") as File | null,
      };

      const result = productSchema.safeParse(data);
      if (!result.success) {
        toast.error("يرجى التأكد من صحة البيانات المدخلة");
        return;
      }

      const newProduct = await CreateProduct(data);
      onProductCreated(newProduct);
      toast.success("تمت إضافة المنتج بنجاح");
      onOpenChange(false);
    } catch (err) {
      toast.error("تعذر إنشاء المنتج، حاول مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl">
        <form action={handleSubmit} className="flex flex-col">
          {/* رأس مخصص بتصميم عصري */}
          <div className="bg-primary/5 p-6 border-b border-primary/10">
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 bg-primary rounded-lg text-primary-foreground">
                <PackagePlus className="h-5 w-5" />
              </div>
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">إضافة منتج جديد</DialogTitle>
                <DialogDescription className="text-muted-foreground/80 text-xs">
                  أدخل تفاصيل المنتج بدقة لتسهيل عمليات الجرد والبيع.
                </DialogDescription>
              </DialogHeader>
            </div>
          </div>

          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            {/* قسم رفع الصورة الاحترافي */}
            <div className="space-y-3">
              <Label className="text-sm font-bold flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-primary" /> صورة المنتج
              </Label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`relative group cursor-pointer border-2 border-dashed rounded-xl transition-all duration-300 flex flex-col items-center justify-center min-h-[140px] 
                  ${imagePreview ? 'border-primary/50 bg-muted/30' : 'border-muted-foreground/20 hover:border-primary/40 hover:bg-primary/5'}`}
              >
                {imagePreview ? (
                  <div className="relative w-full h-full p-2 flex justify-center">
                    <img src={imagePreview} alt="Preview" className="max-h-[120px] rounded-lg object-contain" />
                    <Button 
                      type="button" 
                      variant="destructive" 
                      size="icon" 
                      className="absolute top-1 right-1 h-6 w-6 rounded-full scale-0 group-hover:scale-100 transition-transform"
                      onClick={(e) => { e.stopPropagation(); setImagePreview(null); }}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ) : (
                  <div className="text-center p-4">
                    <div className="mb-2 inline-flex p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                      <PlusIcon className="h-6 w-6" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">اضغط لرفع صورة أو اسحبها هنا</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-1 uppercase tracking-tighter">PNG, JPG up to 5MB</p>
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
              {/* اسم المنتج */}
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="name" className="text-xs font-bold flex items-center gap-2 tracking-wide">
                  <Tag className="h-3.5 w-3.5 text-primary" /> اسم المنتج
                </Label>
                <Input id="name" name="name" placeholder="مثال: رقائق بطاطس بالخل" className="h-10 border-muted-foreground/20 focus:border-primary" required />
              </div>

              {/* الفئة */}
              <div className="space-y-2">
                <Label className="text-xs font-bold flex items-center gap-2 tracking-wide">
                   الفئة
                </Label>
                <Select name="categoryId" required>
                  <SelectTrigger className="h-10 border-muted-foreground/20">
                    <SelectValue placeholder="اختر الفئة" />
                  </SelectTrigger>
                  <SelectContent className="rtl:text-start">
                    <SelectGroup>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id} className="text-sm">
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* سعر البيع */}
              <div className="space-y-2">
                <Label htmlFor="sellingPrice" className="text-xs font-bold flex items-center gap-2 tracking-wide">
                  <BadgeDollarSign className="h-3.5 w-3.5 text-primary" /> سعر البيع
                </Label>
                <div className="relative">
                  <Input 
                    id="sellingPrice" 
                    name="sellingPrice" 
                    type="number" 
                    step="0.01" 
                    placeholder="0.00" 
                    className="h-10 border-muted-foreground/20 pl-10" 
                    required 
                  />
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-muted-foreground uppercase">جنيه</span>
                </div>
              </div>

              {/* الباركود */}
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="barcode" className="text-xs font-bold flex items-center gap-2 tracking-wide">
                  <ScanBarcode className="h-3.5 w-3.5 text-primary" /> الباركود (اختياري)
                </Label>
                <Input id="barcode" name="barcode" placeholder="أدخل رقم الباركود أو امسحه" className="h-10 border-muted-foreground/20 font-mono" />
              </div>
            </div>
          </div>

          <DialogFooter className="p-6 bg-muted/30 border-t border-border flex items-center justify-end gap-3">
            <DialogClose asChild>
              <Button type="button" variant="ghost" className="font-bold text-xs h-10 px-6">
                إلغاء
              </Button>
            </DialogClose>
            <Button 
              type="submit" 
              disabled={isSubmitting} 
              className="font-bold text-xs h-10 px-8 shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  جاري الحفظ
                </>
              ) : "حفظ المنتج"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}