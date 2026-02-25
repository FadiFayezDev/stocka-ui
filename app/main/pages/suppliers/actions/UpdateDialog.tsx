"use client";

import { useState, useEffect } from "react";
import {
    Pencil,
    Loader2,
    Truck,
    X,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogDescription,
    DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UpdateSupplier } from "@/services/supplierServices";
import { supplierSchema } from "@/components/schemas/supplierSchema";
import { useRouter } from "next/navigation";
import { SupplierDto } from "@/components/models/Supplier";

interface UpdateSupplierProps {
    supplier: SupplierDto;
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    onSupplierUpdated: (updatedSupplier: SupplierDto) => void;
}

export function UpdateDialog({
    supplier,
    isOpen,
    onOpenChange,
    onSupplierUpdated,
}: UpdateSupplierProps) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [dir, setDir] = useState<"rtl" | "ltr">("rtl");
    const router = useRouter();

    useEffect(() => {
        if (typeof document !== "undefined") {
            setDir((document.documentElement.dir as "rtl" | "ltr") || "rtl");
        }
    }, [isOpen]);

    useEffect(() => {
        if (supplier && isOpen) {
            setName(supplier.name || "");
            setPhone(supplier.phone || "");
            setEmail(supplier.email || "");
            setAddress(supplier.address || "");
        }
    }, [supplier, isOpen]);

    const isRtl = dir === "rtl";

    const hasChanges =
        name !== supplier?.name ||
        phone !== (supplier?.phone || "") ||
        email !== (supplier?.email || "") ||
        address !== (supplier?.address || "");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!name.trim()) return;

        const data = {
            id: supplier.id,
            brandId: supplier.brandId,
            name: name,
            phone: phone.trim() || null,
            email: email.trim() || null,
            address: address.trim() || null,
        };

        const result = supplierSchema.safeParse({
            brandId: data.brandId,
            name: data.name,
            phone: data.phone,
            email: data.email,
            address: data.address
        });

        if (!result.success) {
            toast.error(isRtl ? "يرجى التأكد من صحة البيانات المدخلة" : "Please check the input data");
            return;
        }

        setIsLoading(true);
        try {
            const updatedSupplier = await UpdateSupplier(supplier.id, data);
            onSupplierUpdated(updatedSupplier || data as any);

            toast.success(
                isRtl ? "تم تحديث المورد بنجاح" : "Supplier updated successfully",
                {
                    icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
                },
            );
            onOpenChange(false);
        } catch (error: any) {
            if (error?.message?.includes("401")) {
                router.replace("/login");
            } else {
                toast.error(
                    isRtl ? "حدث خطأ أثناء التحديث" : "Failed to update supplier",
                    {
                        icon: <AlertCircle className="h-4 w-4 text-destructive" />,
                    },
                );
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl bg-background transition-all">
                {/* Header Design */}
                <div className="relative h-32 bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-background flex items-center justify-center border-b border-border/50">
                    <div className="absolute top-4 right-4 left-4 flex justify-between items-start pointer-events-none">
                        <div
                            className={`p-2 rounded-xl bg-background shadow-sm border border-border/50 transition-transform duration-500 ${hasChanges ? "rotate-12 scale-110" : ""}`}
                        >
                            <Pencil
                                className={`h-6 w-6 ${hasChanges ? "text-blue-500" : "text-muted-foreground"}`}
                            />
                        </div>
                        <DialogClose className="pointer-events-auto h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm border border-border/50 flex items-center justify-center hover:bg-background transition-colors">
                            <X className="h-4 w-4" />
                        </DialogClose>
                    </div>

                    <div className="text-center space-y-1 mt-6">
                        <DialogTitle className="text-2xl font-black tracking-tight uppercase italic">
                            {isRtl ? "تحديث المورد" : "Update Supplier"}
                        </DialogTitle>
                        <DialogDescription className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground opacity-70">
                            {isRtl ? "تعديل بيانات المورد" : "Edit supplier details"}
                        </DialogDescription>
                    </div>
                </div>

                {/* Form Content */}
                <form onSubmit={handleSubmit} className="p-8 space-y-5">
                    {/* Name Field */}
                    <div className="space-y-1">
                        <div className={`flex items-center justify-between ${isRtl ? "flex-row" : "flex-row-reverse"}`}>
                            <Label className="text-[11px] font-black uppercase text-muted-foreground tracking-wider block mb-1">
                                {isRtl ? "اسم المورد *" : "Supplier Name *"}
                            </Label>
                            {name !== supplier?.name && name.length > 0 && (
                                <span className="text-[10px] font-mono text-blue-500 animate-pulse italic">
                                    editing...
                                </span>
                            )}
                        </div>
                        <Input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={isRtl ? "مثال: شركة المراعي..." : "e.g. Almarai Co..."}
                            className={`h-11 bg-muted/30 border-none focus-visible:ring-2 focus-visible:ring-blue-500/20 text-sm font-bold transition-all placeholder:text-muted-foreground/40 ${isRtl ? "text-right" : "text-left"}`}
                            required
                            autoFocus
                        />
                    </div>

                    {/* Grid for Contact Info */}
                    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4`}>
                        {/* Phone Field */}
                        <div className="space-y-1">
                            <Label className="text-[11px] font-black uppercase text-muted-foreground tracking-wider block mb-1">
                                {isRtl ? "رقم الهاتف" : "Phone Number"}
                            </Label>
                            <Input
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder={isRtl ? "050XXXXXXX" : "050XXXXXXX"}
                                className={`h-11 bg-muted/30 border-none focus-visible:ring-2 focus-visible:ring-blue-500/20 text-sm font-bold transition-all placeholder:text-muted-foreground/40 text-left`}
                                dir="ltr"
                            />
                        </div>

                        {/* Email Field */}
                        <div className="space-y-1">
                            <Label className="text-[11px] font-black uppercase text-muted-foreground tracking-wider block mb-1">
                                {isRtl ? "البريد الإلكتروني" : "Email Address"}
                            </Label>
                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="email@example.com"
                                className={`h-11 bg-muted/30 border-none focus-visible:ring-2 focus-visible:ring-blue-500/20 text-sm font-bold transition-all placeholder:text-muted-foreground/40 text-left`}
                                dir="ltr"
                            />
                        </div>
                    </div>

                    {/* Address Field */}
                    <div className="space-y-1">
                        <Label className="text-[11px] font-black uppercase text-muted-foreground tracking-wider block mb-1">
                            {isRtl ? "العنوان" : "Address"}
                        </Label>
                        <Input
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder={isRtl ? "المدينة، الشارع..." : "City, Street..."}
                            className={`h-11 bg-muted/30 border-none focus-visible:ring-2 focus-visible:ring-blue-500/20 text-sm font-bold transition-all placeholder:text-muted-foreground/40 ${isRtl ? "text-right" : "text-left"}`}
                        />
                    </div>

                    {/* Buttons */}
                    <div
                        className={`flex items-center gap-3 pt-4 ${isRtl ? "flex-row-reverse" : "flex-row"}`}
                    >
                        <DialogClose asChild>
                            <Button
                                type="button"
                                variant="ghost"
                                className="flex-1 h-12 font-bold rounded-2xl hover:bg-muted"
                                disabled={isLoading}
                            >
                                {isRtl ? "إلغاء" : "Cancel"}
                            </Button>
                        </DialogClose>

                        <Button
                            type="submit"
                            disabled={isLoading || !name.trim() || !hasChanges}
                            className="flex-[2] h-12 font-black rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-all active:scale-95 gap-2"
                        >
                            {isLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin text-white" />
                            ) : (
                                <>
                                    <CheckCircle2 className="h-5 w-5" />
                                    <span>{isRtl ? "حفظ التغييرات" : "Save Changes"}</span>
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
