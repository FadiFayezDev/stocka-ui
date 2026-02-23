"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PlusIcon, MoreVerticalIcon, Pencil, Power, Ghost } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { GetAllProducts } from "@/services/productsServices";
import CreateDialog from "./actions/CreateDialog";
import { UpdateProductDialog } from "./actions/UpdateDialog";
import { StatusToggleDialog } from "./actions/StatusToggleDialog";

// --- مكون الكرت المحسن والمتكيف ---
const ProductItem = ({
  product,
  index,
  direction,
  onProductUpdated,
}: {
  product: Product;
  index: number;
  direction: "rtl" | "ltr";
  onProductUpdated: (updatedProduct: any) => void;
}) => {
  const isRtl = direction === "rtl";
  const isOutOfStock = product.totalQuantity <= 0;
  const isActive = product.isActive !== false;

  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  // نستخدم ImageUrl مع Key فريد لإجبار المتصفح على الرندر عند التحديث
  const displayImage = product.imageUrl;

  return (
    <>
      <Card
        className={`group relative p-0 overflow-hidden border border-border/40 bg-card hover:ring-1 hover:ring-primary/20 shadow-sm transition-all duration-300 flex flex-col h-full 
        ${!isActive ? "opacity-60 grayscale-[0.6] bg-muted/30" : ""}`}
      >
        {/* ملصق الحالة في المنتصف عند الإيقاف */}
        {!isActive && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none">
            <Badge
              variant="outline"
              className="bg-background/90 backdrop-blur-md text-[10px] font-black border-orange-500/50 text-orange-600 shadow-xl"
            >
              {isRtl ? "متوقف مؤقتاً" : "Archived"}
            </Badge>
          </div>
        )}

        <div className="relative aspect-square w-full overflow-hidden bg-white dark:bg-muted/10">
          {/* القائمة المنسدلة - تتكيف مع الاتجاه */}
          <div
            className={`absolute top-2 ${isRtl ? "left-2" : "right-2"} z-30 opacity-0 group-hover:opacity-100 transition-opacity`}
          >
            <DropdownMenu dir={direction}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 rounded-full shadow-md bg-background/80 backdrop-blur-md border border-border/50"
                >
                  <MoreVerticalIcon className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align={isRtl ? "start" : "end"}
                className="w-48"
              >
                <DropdownMenuLabel
                  className={isRtl ? "text-right" : "text-left"}
                >
                  {isRtl ? "خيارات المنتج" : "Options"}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className={`gap-2 cursor-pointer font-medium ${isRtl ? "flex-row-reverse text-right" : ""}`}
                  onClick={() => setIsUpdateOpen(true)}
                >
                  <Pencil className="h-4 w-4 text-blue-500" />
                  <span>{isRtl ? "تعديل البيانات" : "Edit"}</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  className={`gap-2 cursor-pointer font-medium ${isActive ? "text-orange-600" : "text-emerald-600"} ${isRtl ? "flex-row-reverse text-right" : ""}`}
                  onClick={() => setIsStatusOpen(true)}
                >
                  <Power className="h-4 w-4" />
                  <span>
                    {isActive
                      ? isRtl
                        ? "إيقاف العرض"
                        : "Deactivate"
                      : isRtl
                        ? "تنشيط المنتج"
                        : "Activate"}
                  </span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* الصورة مع Key لإجبار الرندر ومنع ظهور الشبح */}
          {displayImage ? (
            <img
              key={`${product.id}-${isActive}`} // التغيير هنا يضمن إعادة التحميل
              src={displayImage}
              alt={product.name}
              className="h-full w-full object-contain p-4 transition-all duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Ghost className="h-10 w-10 text-muted-foreground/20" />
            </div>
          )}
        </div>

        <CardHeader
          className={`p-3 pb-2 space-y-1 flex-1 ${isRtl ? "text-right" : "text-left"}`}
        >
          <CardTitle className="text-[13px] font-bold line-clamp-2 min-h-[32px] leading-tight text-foreground/90">
            {product.name}
          </CardTitle>
          <div className="text-primary font-black text-base italic flex items-baseline gap-1">
            <span>{product.sellingPrice?.toLocaleString()}</span>
            <span className="text-[9px] font-bold uppercase">
              {isRtl ? "جنيه" : "EGP"}
            </span>
          </div>
        </CardHeader>

        <CardFooter className="p-3 pt-2 flex justify-between items-center border-t border-border/30 bg-muted/5 mt-auto">
          <Badge
            variant={isOutOfStock ? "destructive" : "secondary"}
            className="rounded-sm px-1.5 py-0 text-[9px] font-black uppercase tracking-tighter"
          >
            {isOutOfStock
              ? isRtl
                ? "نفذ"
                : "Out"
              : isRtl
                ? `${product.totalQuantity} بالمخزن`
                : `${product.totalQuantity} In Stock`}
          </Badge>
          <span className="text-[9px] font-mono text-muted-foreground/40 font-bold">
            #{String(index + 1).padStart(3, "0")}
          </span>
        </CardFooter>
      </Card>

      <UpdateProductDialog
        product={product}
        isOpen={isUpdateOpen}
        onOpenChange={setIsUpdateOpen}
        onProductUpdated={onProductUpdated}
      />

      <StatusToggleDialog
        product={product}
        isOpen={isStatusOpen}
        onOpenChange={setIsStatusOpen}
        onProductUpdated={onProductUpdated}
      />
    </>
  );
};

// --- الصفحة الرئيسية ---
export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [direction, setDirection] = useState<"rtl" | "ltr">("rtl");
  const router = useRouter();

  useEffect(() => {
    if (typeof document !== "undefined")
      setDirection((document.dir as "rtl" | "ltr") || "rtl");
    fetchProducts();
  }, [router]);

  const fetchProducts = () => {
    GetAllProducts()
      .then(setProducts)
      .catch((err) =>
        err.message.includes("401")
          ? router.replace("/login")
          : toast.error("فشل التحميل"),
      )
      .finally(() => setIsLoading(false));
  };

  // داخل ProductsPage.tsx
  const handleProductUpdated = (updatedProduct: Product) => {
    setProducts((prev) => {
      // 1. نبحث عن مكان المنتج القديم
      const index = prev.findIndex((p) => p.id === updatedProduct.id);
      if (index === -1) return prev;

      // 2. ننشئ مصفوفة جديدة تماماً
      const newProducts = [...prev];

      // 3. ندمج البيانات لضمان تحديث الـ isActive والـ ImageUrl وكل شيء
      newProducts[index] = {
        ...newProducts[index], // البيانات الأصلية
        ...updatedProduct, // البيانات القادمة من السيرفر
      };

      return newProducts; // إرجاع المصفوفة الجديدة سيجبر React على إعادة الرندر
    });
  };

  const handleProductCreated = (newProd: any) => {
    setProducts((prev) => [newProd, ...prev]);
  };

  if (isLoading) return null;

  const isRtl = direction === "rtl";

  return (
    <div className="flex flex-col h-screen w-full bg-background overflow-hidden p-4 md:p-6 lg:p-8">
      {/* هيدر ثابت */}
      <div
        className={`flex items-center justify-between mb-6 shrink-0 ${isRtl ? "flex-row" : "flex-row-reverse"}`}
      >
        <div className={`space-y-1 ${isRtl ? "text-right" : "text-left"}`}>
          <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
            {isRtl ? "إدارة المنتجات" : "Products Inventory"}
            <Badge variant="outline" className="text-[10px] font-bold">
              {products.length}
            </Badge>
          </h2>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <p className="text-xs text-muted-foreground font-medium opacity-60">
              {isRtl
                ? "تحكم في توافر وأسعار منتجاتك"
                : "Manage your items availability"}
            </p>
          </div>
        </div>
        <Button
          onClick={() => setIsCreateDialogOpen(true)}
          className="gap-2 px-5 py-5 shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all font-bold"
        >
          <PlusIcon className="h-5 w-5" />
          <span className="hidden sm:inline">
            {isRtl ? "إضافة منتج جديد" : "Add New Product"}
          </span>
        </Button>
      </div>

      {/* منطقة الشبكة */}
      <div className="flex-grow min-h-0 w-full">
        <ScrollArea className="h-full w-full">
          <div
            dir={direction}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 pb-20 px-1"
          >
            {products.map((product, index) => (
              <ProductItem
                key={product.id}
                product={product}
                index={index}
                direction={direction}
                onProductUpdated={handleProductUpdated}
              />
            ))}
          </div>
        </ScrollArea>
      </div>

      <CreateDialog
        onProductCreated={handleProductCreated}
        isOpen={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />
    </div>
  );
}
