"use client";

import { useState, useEffect } from "react";
import { Loader2, Trash2, X, Truck, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import { DeleteSupplier } from "@/services/supplierServices";
import { SupplierDto } from "@/components/models/Supplier";

interface DeleteSupplierProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    supplier: SupplierDto | null;
    onSupplierDeleted: (supplierId: string) => void;
}

export function DeleteDialog({
    isOpen,
    onOpenChange,
    supplier,
    onSupplierDeleted
}: DeleteSupplierProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [dir, setDir] = useState<"rtl" | "ltr">("rtl");

    useEffect(() => {
        if (typeof document !== "undefined") {
            setDir((document.documentElement.dir as "rtl" | "ltr") || "rtl");
        }
    }, [isOpen]);

    if (!supplier) return null;

    const isRtl = dir === "rtl";

    const handleDelete = async () => {
        setIsLoading(true);
        try {
            await DeleteSupplier(supplier.id);

            onSupplierDeleted(supplier.id);

            toast.success(isRtl ? "تم حذف المورد بنجاح" : "Supplier deleted successfully");
            onOpenChange(false);
        } catch (err) {
            toast.error(isRtl ? "حدث خطأ أثناء الحذف" : "Deletion failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent
                className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] !right-auto !bottom-auto sm:max-w-[400px] p-0 overflow-hidden border border-border shadow-2xl bg-background text-foreground transition-all duration-200"
            >
                <DialogClose className={`absolute ${isRtl ? 'left-4' : 'right-4'} top-4 rounded-sm opacity-70 hover:opacity-100 transition-opacity z-50`}>
                    <X className="h-4 w-4" />
                </DialogClose>

                <div className="flex flex-col w-full">

                    {/* Header */}
                    <div className={`pt-12 pb-8 flex flex-col items-center gap-4 transition-colors duration-500 bg-red-500/10`}>
                        <div className={`h-20 w-20 rounded-2xl flex items-center justify-center shadow-lg transition-transform hover:scale-105 duration-300 bg-red-500 text-white animate-pulse`}>
                            <Trash2 className="h-10 w-10" />
                        </div>

                        <div className="text-center px-6 space-y-1">
                            <DialogTitle className="text-xl font-black text-red-600 dark:text-red-400">
                                {isRtl ? "حذف المورد؟" : "Delete Supplier?"}
                            </DialogTitle>
                            <DialogDescription className="text-xs font-medium text-muted-foreground leading-relaxed flex items-center justify-center gap-2 mt-2">
                                <AlertTriangle className="h-4 w-4 text-amber-500" />
                                {isRtl
                                    ? "تحذير: هذا الإجراء لا يمكن التراجع عنه!"
                                    : "Warning: This action cannot be undone!"}
                            </DialogDescription>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="px-6 py-6">
                        <div className="flex flex-col gap-2 p-4 rounded-xl border border-border bg-muted/20">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-lg bg-background border border-border flex flex-shrink-0 items-center justify-center">
                                    <Truck className={`h-6 w-6 text-red-500`} />
                                </div>
                                <div className={`flex-1 overflow-hidden ${isRtl ? 'text-right' : 'text-left'}`}>
                                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest leading-none mb-1">
                                        {isRtl ? "اسم المورد المراد حذفه" : "Supplier to delete"}
                                    </p>
                                    <p className="font-bold text-sm truncate">{supplier.name}</p>
                                </div>
                            </div>
                            {(supplier.phone || supplier.email) && (
                                <div className={`pt-2 mt-2 border-t border-border/50 ${isRtl ? 'text-right' : 'text-left'}`}>
                                    <p className="text-xs text-muted-foreground truncate" dir="ltr">
                                        {supplier.phone && <span className="mr-2">{supplier.phone}</span>}
                                        {supplier.email && <span>{supplier.email}</span>}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="p-6 pt-0 grid grid-cols-2 gap-3">
                        <DialogClose asChild>
                            <Button
                                variant="outline"
                                className="h-11 font-bold rounded-xl border-border hover:bg-muted"
                                disabled={isLoading}
                            >
                                {isRtl ? "إلغاء الأمر" : "Cancel Action"}
                            </Button>
                        </DialogClose>

                        <Button
                            onClick={handleDelete}
                            disabled={isLoading}
                            className={`h-11 font-bold rounded-xl gap-2 shadow-lg transition-all active:scale-95 bg-red-600 hover:bg-red-700 text-white focus:ring-2 focus:ring-red-600/20`}
                        >
                            {isLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <>
                                    <Trash2 className="h-4 w-4" />
                                    <span>{isRtl ? "حذف نهائي" : "Permanent Delete"}</span>
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
