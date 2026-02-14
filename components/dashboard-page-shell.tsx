import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type DashboardPageShellProps = {
  title: string;
  description: string;
};

export function DashboardPageShell({ title, description }: DashboardPageShellProps) {
  return (
    <div className="p-4 w-full h-full overflow-auto">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-muted-foreground text-sm mt-1">{description}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>ملخص سريع</CardTitle>
            <CardDescription>نظرة عامة على الصفحة</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            هذه صفحة مبدئية جاهزة للربط بالبيانات الفعلية.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>الحالة الحالية</CardTitle>
            <CardDescription>مؤشر التنفيذ</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            الصفحة مفعلة داخل الشريط الجانبي ويمكن تطوير محتواها الآن.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>الخطوة التالية</CardTitle>
            <CardDescription>اقتراح التطوير</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            اربط عناصر الواجهة بجداول قاعدة البيانات المناسبة لهذا القسم.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
