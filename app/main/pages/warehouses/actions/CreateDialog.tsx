"use client";

import { useState, useEffect } from "react";
import { 
  Warehouse, 
  MapPin, 
  Plus, 
  Loader2, 
  X, 
  Box, 
  Globe, 
  CheckCircle2,
  Navigation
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

// افترضت اسم الخدمة بناءً على نمط مشروعك
// import { CreateWarehouse } from "@/services/warehouseServices";

export default function CreateWarehouseDialog({
  isOpen,
  onOpenChange,
  onWarehouseCreated,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onWarehouseCreated: (newWarehouse: any) => void;
}) {
  const [formData, setFormData] = useState({ name: "", location: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [dir, setDir] = useState<"rtl" | "ltr">("rtl");

  useEffect(() => {
    if (typeof document !== "undefined") {
      setDir((document.documentElement.dir as "rtl" | "ltr") || "rtl");
    }
  }, [isOpen]);

  const isRtl = dir === "rtl";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // محاكاة الطلب (يجب استبداله بالـ API الفعلي)
      // const result = await CreateWarehouse(formData);
      
      // للمحاكاة فقط:
      await new Promise(resolve => setTimeout(resolve, 1000));
      onWarehouseCreated({ ...formData, id: Date.now(), isActive: true });
      
      toast.success(isRtl ? "تم إنشاء المستودع بنجاح" : "Warehouse established", {
        description: isRtl ? `المستودع ${formData.name} جاهز للعمل.` : `${formData.name} is ready for operations.`,
      });
      setFormData({ name: "", location: "" });
      onOpenChange(false);
    } catch (error) {
      toast.error(isRtl ? "فشلت العملية" : "Process failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl bg-background ring-1 ring-border/50">
        
        {/* Header Section - التصميم العصري الملون */}
        <div className="relative h-40 bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
          {/* خلفية تزيينية (Grid Pattern) */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',  backgroundSize: '20px 20px' }} />
          
          <div className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'}`}>
            <DialogClose className="h-8 w-8 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors">
              <X className="h-4 w-4" />
            </DialogClose>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className={`p-4 rounded-2xl bg-primary shadow-[0_0_30px_rgba(var(--primary),0.3)] transition-all duration-500 ${formData.name ? 'scale-110 rotate-3' : 'scale-100'}`}>
              <Warehouse className="h-8 w-8 text-primary-foreground" />
            </div>
            <DialogTitle className="text-xl font-black text-white italic tracking-tight uppercase">
              {isRtl ? "تأسيس مستودع جديد" : "Establish New Hub"}
            </DialogTitle>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          
          {/* حقل اسم المستودع */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
              <Box className="h-3 w-3" />
              {isRtl ? "اسم المنشأة" : "Facility Name"}
            </Label>
            <div className="group relative">
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={isRtl ? "مثال: مستودع المنطقة الحرة" : "e.g. Free Zone Logistics"}
                className={`h-14 bg-muted/30 border-none font-bold text-lg focus-visible:ring-2 focus-visible:ring-primary/20 transition-all ${isRtl ? 'text-right' : 'text-left'}`}
                required
              />
              <div className="absolute bottom-0 left-0 h-[2px] bg-primary transition-all duration-500 w-0 group-focus-within:w-full" />
            </div>
          </div>

          {/* حقل الموقع الجغرافي */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
              <Navigation className="h-3 w-3" />
              {isRtl ? "الموقع الجغرافي" : "Geographic Location"}
            </Label>
            <div className="group relative">
              <div className={`absolute inset-y-0 ${isRtl ? 'left-4' : 'right-4'} flex items-center text-muted-foreground group-focus-within:text-primary transition-colors`}>
                <MapPin className="h-5 w-5" />
              </div>
              <Input
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder={isRtl ? "العنوان بالتفصيل..." : "Full address details..."}
                className={`h-14 bg-muted/30 border-none font-bold transition-all focus-visible:ring-2 focus-visible:ring-primary/20 ${isRtl ? 'text-right pr-4 pl-12' : 'text-left pl-4 pr-12'}`}
              />
            </div>
          </div>

          {/* زر الإنشاء */}
          <div className={`flex items-center gap-3 pt-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
            <DialogClose asChild>
              <Button type="button" variant="ghost" className="h-12 flex-1 font-bold rounded-xl text-muted-foreground">
                {isRtl ? "تراجع" : "Cancel"}
              </Button>
            </DialogClose>
            
            <Button 
              type="submit" 
              disabled={isLoading || !formData.name}
              className="h-12 flex-[2] font-black rounded-xl bg-primary text-primary-foreground shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all active:scale-95 gap-2"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Plus className="h-5 w-5" />
                  <span>{isRtl ? "تأكيد الإنشاء" : "Confirm Setup"}</span>
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Footer استراتيجي */}
        <div className="bg-muted/30 p-4 border-t border-border/50 flex items-center justify-center gap-2">
          <Globe className="h-3 w-3 text-muted-foreground/50" />
          <span className="text-[9px] font-bold text-muted-foreground/50 uppercase tracking-widest">
            Global Logistics Infrastructure v2
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}