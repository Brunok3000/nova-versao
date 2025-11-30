import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    DollarSign,
    Users,
    CreditCard,
    TrendingUp,
    TrendingDown,
    BarChart as BarChartIcon,
    PieChart as PieChartIcon,
    Globe,
    LucideIcon
} from "lucide-react";
import {
    Bar,
    BarChart,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Line,
    ComposedChart,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import { REPORTS_DATA } from "@/data/constants";
import { cn } from "@lib/utils";

interface KpiCardProps {
    title: string;
    value: number;
    change: number;
    period: string;
    icon: LucideIcon;
    format?: 'currency' | 'number';
}

const KpiCard = ({ title, value, change, period, icon: Icon, format = 'currency' }: KpiCardProps) => {
    const isPositive = change >= 0;
    const formattedValue = format === 'currency'
        ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
        : `${value}`;

    return (
        <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-zinc-400">{title}</CardTitle>
                <Icon className="h-5 w-5 text-zinc-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-white">{formattedValue}</div>
                <p className="text-xs text-zinc-500 flex items-center">
                    <span className={cn("flex items-center gap-1", isPositive ? "text-emerald-500" : "text-red-500")}>
                        {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {change}%
                    </span>
                    <span className="ml-1">vs. {period}</span>
                </p>
            </CardContent>
        </Card>
    );
};

const PartnerReports = () => {
    const { kpiData, salesOverTime, topProducts, customerDemographics, trafficSource } = REPORTS_DATA;
    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#D0ED57"];
    const GENDER_COLORS = ["#8884d8", "#82ca9d", "#ffc658"];


    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 bg-background">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-white">Relatórios Avançados</h2>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <KpiCard title="Receita Total" value={kpiData.totalRevenue.value} change={kpiData.totalRevenue.change} period={kpiData.totalRevenue.period} icon={DollarSign} />
                <KpiCard title="Novos Clientes" value={kpiData.newCustomers.value} change={kpiData.newCustomers.change} period={kpiData.newCustomers.period} icon={Users} format="number" />
                <KpiCard title="Ticket Médio" value={kpiData.averageOrderValue.value} change={kpiData.averageOrderValue.change} period={kpiData.averageOrderValue.period} icon={CreditCard} />
                <KpiCard title="Taxa de Conversão" value={kpiData.conversionRate.value} change={kpiData.conversionRate.change} period={kpiData.conversionRate.period} icon={TrendingUp} format="number" />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Gráfico de Vendas */}
                <Card className="lg:col-span-4 bg-zinc-900/50 border-zinc-800">
                    <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2"><BarChartIcon size={20} /> Visão Geral de Vendas</CardTitle>
                        <CardDescription>Receita dos últimos meses</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={350}>
                            <ComposedChart data={salesOverTime}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8884d8" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `R$${value / 1000}k`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', color: '#fff' }}
                                    labelStyle={{ color: '#a1a1aa' }}
                                />
                                <Legend wrapperStyle={{ fontSize: "14px" }} />
                                <Line type="monotone" dataKey="sales" name="Vendas" stroke="#8884d8" strokeWidth={2} dot={false} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Produtos Mais Vendidos */}
                <Card className="lg:col-span-3 bg-zinc-900/50 border-zinc-800">
                    <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2"><PieChartIcon size={20} /> Produtos Mais Vendidos</CardTitle>
                        <CardDescription>Distribuição de vendas por produto</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={350}>
                            <PieChart>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', color: '#fff' }}
                                />
                                <Pie data={topProducts} dataKey="sales" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} label={(props) => props.name}>
                                    {topProducts.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                </Pie>
                                <Legend wrapperStyle={{ fontSize: "14px" }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Demografia de Clientes */}
                <Card className="lg:col-span-4 bg-zinc-900/50 border-zinc-800">
                    <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2"><Users size={20} /> Demografia dos Clientes</CardTitle>
                        <CardDescription>Distribuição por idade e gênero</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                        <div className="h-[250px]">
                            <h3 className="text-center text-sm font-semibold text-zinc-400 mb-2">Distribuição por Idade</h3>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={customerDemographics.byAge} layout="vertical" margin={{ left: 25, right: 25 }}>
                                    <XAxis type="number" hide />
                                    <YAxis type="category" dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} width={50} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46' }}
                                        labelStyle={{ color: '#a1a1aa' }}
                                        formatter={(value) => [`${value}%`, 'Percentual']}
                                    />
                                    <Bar dataKey="value" name="Idade" fill="#00C49F" radius={[4, 4, 0, 0]} barSize={20} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="h-[250px]">
                            <h3 className="text-center text-sm font-semibold text-zinc-400 mb-2">Distribuição por Gênero</h3>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46' }}
                                        formatter={(value, name) => [`${value}%`, name]}
                                    />
                                    <Pie data={customerDemographics.byGender} dataKey="value" nameKey="name" cx="50%" cy="40%" innerRadius={40} outerRadius={60} paddingAngle={5} label={(props) => `${props.payload.value}%`}>
                                        {customerDemographics.byGender.map((_, index) => <Cell key={`cell-${index}`} fill={GENDER_COLORS[index % GENDER_COLORS.length]} />)}
                                    </Pie>
                                    <Legend wrapperStyle={{ fontSize: "14px", paddingTop: "15px" }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Origem de Tráfego */}
                <Card className="lg:col-span-3 bg-zinc-900/50 border-zinc-800">
                    <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2"><Globe size={20} /> Origem do Tráfego</CardTitle>
                        <CardDescription>Fontes de acesso à sua página</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={350}>
                            <PieChart>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', color: '#fff' }}
                                />
                                <Pie data={trafficSource} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} label={(props) => props.name}>
                                    {trafficSource.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill || COLORS[index % COLORS.length]} />)}
                                </Pie>
                                <Legend wrapperStyle={{ fontSize: "14px" }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default PartnerReports;
