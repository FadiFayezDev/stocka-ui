"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { 
  Plus, 
  Warehouse, 
  MapPin, 
  Box, 
  MoreHorizontal, 
  Activity,
  Search,
  ArrowUpRight
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GetAllWarehouses } from "@/services/WarehouseServices";
import { boolean } from "zod";
import CreateWarehouseDialog from "./actions/CreateDialog";

// --- مكون كرت المستودع (WarehouseCard) ---
const WarehouseCard = ({ warehouse, direction, onUpdate }: any) => {
  const isRtl = direction === "rtl";
  const isActive = warehouse.isActive;

  return (
    <Card className={`group relative overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-500 ${!isActive ? 'opacity-60' : ''}`}>
      <CardContent className="p-0">
        {/* التدرج اللوني العلوي بناءً على الحالة */}
        <div className={`h-2 w-full ${isActive ? 'bg-primary' : 'bg-muted-foreground/30'}`} />
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300 ${isActive ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
              <Warehouse className="h-6 w-6" />
            </div>
            
            <DropdownMenu dir={direction}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align={isRtl ? "start" : "end"}>
                <DropdownMenuItem className="gap-2 cursor-pointer font-bold">
                  {isRtl ? "تعديل البيانات" : "Edit Details"}
                </DropdownMenuItem>
                <DropdownMenuItem className={`gap-2 cursor-pointer font-bold ${isActive ? 'text-orange-600' : 'text-emerald-600'}`}>
                  {isActive ? (isRtl ? "تعطيل" : "Deactivate") : (isRtl ? "تنشيط" : "Activate")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className={isRtl ? "text-right" : "text-left"}>
            <h3 className="text-lg font-black tracking-tight mb-1 group-hover:text-primary transition-colors">
              {warehouse.name}
            </h3>
            <div className="flex items-center gap-1 text-muted-foreground text-xs mb-4">
              <MapPin className="h-3 w-3" />
              <span>{warehouse.location || (isRtl ? "موقع غير محدد" : "No location")}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <div className="bg-muted/30 p-3 rounded-xl border border-border/50">
                <p className="text-[9px] uppercase font-black text-muted-foreground mb-1">{isRtl ? "المنتجات" : "Items"}</p>
                <p className="font-mono font-bold text-sm">1,240</p>
              </div>
              <div className="bg-muted/30 p-3 rounded-xl border border-border/50">
                <p className="text-[9px] uppercase font-black text-muted-foreground mb-1">{isRtl ? "الحالة" : "Status"}</p>
                <Badge className={`text-[8px] h-4 ${isActive ? 'bg-emerald-500' : 'bg-orange-500'}`}>
                   {isActive ? (isRtl ? "نشط" : "Live") : (isRtl ? "مغلق" : "Off")}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        
        {/* زر سهم شيك يظهر عند الهوفر */}
        <div className={`absolute bottom-4 ${isRtl ? 'left-4' : 'right-4'} opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0`}>
           <div className="p-2 rounded-full bg-primary text-white shadow-lg shadow-primary/40">
              <ArrowUpRight className="h-4 w-4" />
           </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function WarehousePage() {
  const [warehouses, setWarehouses] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [direction, setDirection] = useState<"rtl" | "ltr">("rtl");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter();

  useEffect(() => {
    if (typeof document !== "undefined") setDirection((document.dir as "rtl" | "ltr") || "rtl");
    // fetchWarehouses logic here
    fetchProductCategory()
  }, []);

    const fetchProductCategory = () => {
      GetAllWarehouses()
        .then(setWarehouses)
        .catch((err) => 
          err.message.includes("401")
            ? router.replace("/login")
            : toast.error("فشل التحميل"),
        )
        .finally(() => setIsLoading(false));
    };
  

  const isRtl = direction === "rtl";

  return (
    <div className="flex flex-col h-screen w-full bg-[#f8f9fb] dark:bg-background overflow-hidden p-6 md:p-10">
      
      {/* Header عصري جداً */}
      <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 ${isRtl ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
        <div className={isRtl ? "text-right" : "text-left"}>
          <div className="flex items-center gap-3 mb-2">
             <div className="h-12 w-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center text-white dark:text-black">
                <Warehouse className="h-6 w-6" />
             </div>
             <div>
                <h1 className="text-3xl font-black tracking-tighter uppercase italic">{isRtl ? "المستودعات" : "Warehouses"}</h1>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.3em]">{isRtl ? "إدارة مواقع التخزين والتوزيع" : "Storage & Logistics Hub"}</p>
             </div>
          </div>
        </div>

        <div className={`flex items-center gap-4 ${isRtl ? 'flex-row' : 'flex-row-reverse'}`}>
          <div className="relative w-72">
            <Search className={`absolute top-3 ${isRtl ? 'left-3' : 'right-3'} h-4 w-4 text-muted-foreground`} />
            <Input 
              placeholder={isRtl ? "ابحث عن مستودع..." : "Find a warehouse..."}
              className={`h-12 border-none bg-white dark:bg-muted/50 shadow-sm rounded-2xl ${isRtl ? 'pr-3 pl-10 text-right' : 'pl-3 pr-10'}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button 
            onClick={() => setIsCreateOpen(true)}
            className="h-12 px-8 rounded-2xl font-black bg-primary text-primary-foreground shadow-xl shadow-primary/20 hover:scale-105 transition-all"
          >
            <Plus className="h-5 w-5 mr-2" />
            {isRtl ? "مستودع جديد" : "New Hub"}
          </Button>
        </div>
      </div>

      {/* Grid المستودعات */}
      <ScrollArea className="flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
          {/* Loop over warehouses */}
          {[1,2,3].map((i) => (
            <WarehouseCard 
              key={i} 
              warehouse={{id: i, name: `الرئيسي ${i}`, location: "القاهرة، مصر", isActive: i !== 3}} 
              direction={direction} 
            />
          ))}
        </div>
      </ScrollArea>

      <CreateWarehouseDialog isOpen={isCreateOpen} onOpenChange={setIsCreateOpen} onWarehouseCreated={() => {}} />
    </div>
  );
}