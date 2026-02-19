import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

const products = [
  {
    id: 1,
    name: "رقائق بطاطس بيج شيبس بالخل والملح - 63 جرام",
    price: 8.99,
    stock: 100, // قيمة افتراضية للتجربة
    category: "سناكس",
    image: "/products/big chips.jpg",
  },
  {
    id: 2,
    name: "هوهوز كينج رول كيك الشوكولاتة بالكريمة",
    price: 10.0,
    stock: 50,
    category: "حلويات",
    image: "/products/Hohos.jpg",
  },
  {
    id: 3,
    name: "مولتو ميني ماجنم بالشوكولاتة والبندق - 70 جرام",
    price: 15.0,
    stock: 75,
    category: "مخبوزات",
    image: "/products/Molto Magnum.jpg",
  },
  {
    id: 4,
    name: "في سوبر صودا كولا مشروب غازي - 300 مل",
    price: 15.25,
    stock: 200,
    category: "مشروبات",
    image: "/products/VCola.jpg",
  },
  {
    id: 5,
    name: "مولتو كرواسون XXL بالشوكولاتة",
    price: 10.0,
    stock: 120,
    category: "مخبوزات",
    image: "/products/Molto.jpg",
  },
];

function ProductsPage() {
  return (
    <div className="p-4 w-full h-full min-h-0 flex flex-col items-center justify-start">
      <h2 className="text-xl font-bold font-sans w-full">المنتجات</h2>

      <div className="border-b-2 w-full text-center py-2 font-bold flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-xs font-medium font-bold px-2 py-1 rounded">
            عدد المنتجات: {products.length}
          </span>
        </div>
        <Dialog>
          <form>
            <DialogTrigger asChild>
              <Button variant="outline">
                <PlusIcon className="h-4 w-4" />
                إضافة منتج
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
              <DialogHeader>
                <DialogTitle>تعديل بيانات المنتج</DialogTitle>
                <DialogDescription>
                  عدّل بيانات المنتج من هنا ثم اضغط حفظ.
                </DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <Label htmlFor="name-1">الاسم</Label>
                  <Input id="name-1" name="name" defaultValue="منتج جديد" />
                </Field>
                <Field>
                  <Label htmlFor="username-1">الكود</Label>
                  <Input
                    id="username-1"
                    name="username"
                    defaultValue="PRD-001"
                  />
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">إلغاء</Button>
                </DialogClose>
                <Button type="submit">حفظ التغييرات</Button>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
      </div>
      <ScrollArea className="w-full flex-1 min-h-0 px-4">
        <div
          dir="rtl"
          className="w-full mt-4 grid grid-cols-1 gap-4 pb-4 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          {products.map((product, index) => (
            <Card className="max-w-sm overflow-hidden pt-0" key={index}>
              <img
                src={product.image}
                alt="صورة المنتج"
                title="صورة المنتج"
                className="relative z-20 aspect-video w-full object-cover"
              />
              <CardHeader className="rtl:text-end">
                <CardTitle>{product.name}</CardTitle>
                <CardDescription>السعر: {product.price} جنيه</CardDescription>
              </CardHeader>
              <CardFooter>
                <Badge variant="secondary" className="ml-auto">
                  {product.stock} في المخزن
                </Badge>
              </CardFooter>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

export default ProductsPage;
