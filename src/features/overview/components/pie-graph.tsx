'use client';

import { LabelList, Pie, PieChart } from 'recharts';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from '@/components/ui/chart';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/icons';

const chartData = [
  {
    browser: 'chrome',
    label: 'AC & Pendingin',
    visitors: 340,
    fill: 'var(--color-chrome)',
    color: 'var(--chart-1)'
  },
  {
    browser: 'safari',
    label: 'Kelistrikan',
    visitors: 280,
    fill: 'var(--color-safari)',
    color: 'var(--chart-2)'
  },
  {
    browser: 'firefox',
    label: 'Sanitasi & Air',
    visitors: 220,
    fill: 'var(--color-firefox)',
    color: 'var(--chart-3)'
  },
  {
    browser: 'edge',
    label: 'Furnitur & Meja',
    visitors: 190,
    fill: 'var(--color-edge)',
    color: 'var(--chart-4)'
  },
  {
    browser: 'other',
    label: 'IT & Proyektor',
    visitors: 110,
    fill: 'var(--color-other)',
    color: 'var(--chart-5)'
  }
];

const totalVisitors = chartData.reduce((sum, item) => sum + item.visitors, 0);

const chartConfig = {
  visitors: {
    label: 'Total Reports'
  },
  chrome: {
    label: 'AC & Pendingin',
    color: 'var(--chart-1)'
  },
  safari: {
    label: 'Kelistrikan',
    color: 'var(--chart-2)'
  },
  firefox: {
    label: 'Sanitasi & Air',
    color: 'var(--chart-3)'
  },
  edge: {
    label: 'Furnitur & Meja',
    color: 'var(--chart-4)'
  },
  other: {
    label: 'IT & Proyektor',
    color: 'var(--chart-5)'
  }
} satisfies ChartConfig;

export function PieGraph() {
  return (
    <Card className='flex h-full flex-col'>
      <CardHeader className='items-center pb-0'>
        <CardTitle className='flex items-center gap-2'>
          Kategori Kerusakan
          <Badge variant='outline'>
            <Icons.trendingUp className='mr-1 size-3' />
            Semester Ini
          </Badge>
        </CardTitle>
        <CardDescription>Distribusi laporan fasilitas Kampus A FT UNJ</CardDescription>
      </CardHeader>
      <CardContent className='flex flex-1 flex-col items-center justify-between gap-4 pb-5 pt-2'>
        <ChartContainer
          config={chartConfig}
          className='[&_.recharts-text]:fill-background mx-auto aspect-square w-full max-h-[240px] min-h-[210px]'
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey='browser' hideLabel />} />
            <Pie
              data={chartData}
              innerRadius={38}
              dataKey='visitors'
              nameKey='browser'
              radius={10}
              cornerRadius={8}
              paddingAngle={4}
            >
              <LabelList
                dataKey='visitors'
                stroke='none'
                fontSize={12}
                fontWeight={500}
                fill='currentColor'
                formatter={(value) => String(value ?? '')}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        {/* Legenda & Keterangan Kategori Kerusakan */}
        <div className='w-full space-y-2 border-t pt-3'>
          <div className='flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground px-1'>
            <span>Kategori</span>
            <span>Jumlah &amp; Persentase</span>
          </div>
          <div className='space-y-1.5'>
            {chartData.map((item) => {
              const pct = ((item.visitors / totalVisitors) * 100).toFixed(1);
              return (
                <div
                  key={item.browser}
                  className='flex items-center justify-between gap-2 rounded-md px-1.5 py-1 text-xs hover:bg-muted/40 transition-colors'
                >
                  <div className='flex items-center gap-2 min-w-0'>
                    <span
                      className='size-2.5 rounded-full shrink-0'
                      style={{ backgroundColor: item.color }}
                      aria-hidden='true'
                    />
                    <span className='font-medium text-foreground truncate'>{item.label}</span>
                  </div>
                  <div className='flex items-center gap-2 shrink-0 tabular-nums'>
                    <span className='font-semibold text-foreground'>{item.visitors}</span>
                    <span className='text-muted-foreground w-11 text-right'>({pct}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
