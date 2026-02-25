"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  PlusIcon,
  Pencil,
  Trash2,
  Truck,
  Search,
  LayoutGrid,
  Phone,
  Mail,
  MapPin
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { GetAllSuppliers } from "@/services/supplierServices";
import { SupplierDto } from "@/components/models/Supplier";
import CreateDialog from "./actions/CreateDialog";
import { UpdateDialog } from "./actions/UpdateDialog";
import { DeleteDialog } from "./actions/DeleteDialog";

// --- Supplier Item Component ---
const SupplierItem = ({
  supplier,
  index,
  direction,
  onSupplierUpdated,
  onSupplierDeleted,
}: {
  supplier: SupplierDto;
  index: number;
  direction: "rtl" | "ltr";
  onSupplierUpdated: (updated: SupplierDto) => void;
  onSupplierDeleted: (id: string) => void;
}) => {
  const isRtl = direction === "rtl";
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <>
      <Card
        dir={direction}
        className={`group flex flex-col justify-between p-4 transition-all duration-300 border-border/50 hover:shadow-md hover:border-primary/20 bg-card`}
      >
        <div className={`flex items-start justify-between gap-4 ${isRtl ? "flex-row" : "flex-row-reverse"}`}>
          <div className={`flex flex-1 items-center gap-4 ${isRtl ? "text-right" : "text-left"}`}>
            <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
              <Truck className="h-6 w-6" />
            </div>
            <div className="overflow-hidden">
              <h3 className="font-bold text-base text-foreground/90 truncate">
                {supplier.name}
              </h3>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                {supplier.phone && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap" dir="ltr">
                    <Phone className="h-3 w-3" />
                    <span>{supplier.phone}</span>
                  </div>
                )}
                {supplier.email && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap" dir="ltr">
                    <Mail className="h-3 w-3" />
                    <span className="truncate max-w-[120px]" title={supplier.email}>{supplier.email}</span>
                  </div>
                )}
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
        </div>

        {/* Footer info (Address) */}
        {supplier.address && (
          <div className="mt-4 pt-3 border-t border-border/50">
            <div className={`flex items-start gap-1.5 text-xs text-muted-foreground ${isRtl ? "flex-row" : "flex-row-reverse text-right"}`}>
              <MapPin className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
              <span className="line-clamp-1" title={supplier.address}>{supplier.address}</span>
            </div>
          </div>
        )}
      </Card>

      {/* Dialogs */}
      <UpdateDialog
        supplier={supplier}
        isOpen={isUpdateOpen}
        onOpenChange={setIsUpdateOpen}
        onSupplierUpdated={onSupplierUpdated}
      />

      <DeleteDialog
        supplier={supplier}
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onSupplierDeleted={onSupplierDeleted}
      />
    </>
  );
};

// --- Main Page ---
export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<SupplierDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [direction, setDirection] = useState<"rtl" | "ltr">("rtl");
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (typeof document !== "undefined")
      setDirection((document.dir as "rtl" | "ltr") || "rtl");
    fetchSuppliers();
  }, []);

  const fetchSuppliers = () => {
    GetAllSuppliers()
      .then(setSuppliers)
      .catch((err) =>
        err.message.includes("401")
          ? router.replace("/login")
          : toast.error(direction === "rtl" ? "فشل تحميل قائمة الموردين" : "Failed to load suppliers"),
      )
      .finally(() => setIsLoading(false));
  };

  const handleSupplierUpdated = (updatedSupplier: SupplierDto) => {
    setSuppliers((prev) =>
      prev.map((s) => (s.id === updatedSupplier.id ? { ...s, ...updatedSupplier } : s)),
    );
  };

  const handleSupplierCreated = (newSupplier: SupplierDto) => {
    setSuppliers((prev) => [newSupplier, ...prev]);
  };

  const handleSupplierDeleted = (id: string) => {
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
  };

  const filteredSuppliers = suppliers.filter((supplier) =>
    supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (supplier.phone && supplier.phone.includes(searchQuery)) ||
    (supplier.email && supplier.email.toLowerCase().includes(searchQuery.toLowerCase()))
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
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <h1 className="text-2xl font-black tracking-tight tracking-tighter">
                {isRtl ? "قائمة الموردين" : "Suppliers List"}
              </h1>
              <Badge variant="secondary" className="rounded-full font-bold">
                {suppliers.length}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              {isRtl
                ? "إدارة الموردين وبيانات التواصل الخاصة بهم"
                : "Manage suppliers and their contact details"}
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
                placeholder={isRtl ? "بحث بالاسم، الجوال أو الإيميل..." : "Search name, phone, email..."}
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
              {isRtl ? "لمورد جديد" : "Add Supplier"}
            </Button>
          </div>
        </div>
      </header>

      {/* Content Section */}
      <main className="flex-grow min-h-0 p-4 md:p-8">
        <ScrollArea className="h-full">
          {filteredSuppliers.length > 0 ? (
            <div dir={direction} className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-20">
              {filteredSuppliers.map((supplier, index) => (
                <SupplierItem
                  key={supplier.id}
                  supplier={supplier}
                  index={index}
                  direction={direction}
                  onSupplierUpdated={handleSupplierUpdated}
                  onSupplierDeleted={handleSupplierDeleted}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-[50vh] text-center opacity-40">
              <div className="p-6 bg-muted rounded-full mb-4">
                <LayoutGrid className="h-12 w-12" />
              </div>
              <h3 className="text-lg font-bold">
                {isRtl ? "لا يوجد موردين متاحين" : "No suppliers found"}
              </h3>
              <p className="text-sm">
                {isRtl
                  ? "ابدأ بإضافة أول مورد للنظام الخاصة بك"
                  : "Start by adding your first supplier to the system"}
              </p>
            </div>
          )}
        </ScrollArea>
      </main>

      <CreateDialog
        onSupplierCreated={handleSupplierCreated}
        isOpen={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />
    </div>
  );
}
