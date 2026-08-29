'use client';

/* oxlint-disable nextjs/no-img-element -- The shared Vinext/Vite page serves one local static preview without a framework image optimizer. */

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  FileWarning,
  LockKeyhole,
  PackageOpen,
  Printer,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';

type ChangeOrder = {
  client: string;
  provider: string;
  project: string;
  reference: string;
  originalScope: string;
  changeTitle: string;
  changeDetail: string;
  reason: string;
  originalTotal: number;
  fee: number;
  days: number;
  payment: string;
  startRule: string;
  note: string;
};

const STORAGE_KEY = 'scopeguard-change-order-v1';

const initialOrder: ChangeOrder = {
  client: '原野设计工作室',
  provider: '松果数字工作室',
  project: '品牌官网升级',
  reference: '原报价单 OF-20260820',
  originalScope: '企业官网 8 个页面的界面设计与响应式前端开发，不包含会员系统。',
  changeTitle: '新增会员中心与登录流程',
  changeDetail: '新增注册、登录、找回密码和个人资料页，并接入客户现有用户接口。',
  reason: '客户在原范围确认后提出新增业务需求。',
  originalTotal: 23800,
  fee: 6800,
  days: 7,
  payment: '本变更费用 50% 确认后支付，50% 随原项目尾款支付。',
  startRule: '变更单确认且首付款到账后的下一个工作日开始执行。',
  note: '除本变更单明确调整的范围、费用与工期外，原合同或报价单其余约定继续有效。',
};

const money = new Intl.NumberFormat('zh-CN', {
  style: 'currency',
  currency: 'CNY',
  maximumFractionDigits: 0,
});

function today() {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export default function Home() {
  const [order, setOrder] = useState<ChangeOrder>(initialOrder);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let storedOrder: ChangeOrder | null = null;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) storedOrder = JSON.parse(stored) as ChangeOrder;
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }

    const frame = window.requestAnimationFrame(() => {
      if (storedOrder) setOrder(storedOrder);
      setHydrated(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  }, [hydrated, order]);

  const newTotal = useMemo(
    () => Number(order.originalTotal || 0) + Number(order.fee || 0),
    [order.originalTotal, order.fee],
  );

  const orderNumber = useMemo(() => {
    const date = new Date();
    return `SG-${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}-01`;
  }, []);

  function update<K extends keyof ChangeOrder>(field: K, value: ChangeOrder[K]) {
    setOrder((current) => ({ ...current, [field]: value }));
  }

  function resetOrder() {
    setOrder(initialOrder);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="no-print sticky top-0 z-30 border-b border-border/80 bg-background/88 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between px-5 lg:px-8">
          <a className="flex items-center gap-2.5 font-semibold tracking-tight" href="#top">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <FileWarning className="size-4.5" />
            </span>
            ScopeGuard <span className="hidden font-normal text-muted-foreground sm:inline">需求变更单</span>
          </a>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-1.5 text-xs text-muted-foreground md:flex">
              <LockKeyhole className="size-4 text-primary" />
              自动保存 · 数据只留在本机
            </span>
            <Button variant="outline" size="lg" onClick={resetOrder} aria-label="恢复示例内容">
              <RotateCcw /><span className="hidden sm:inline">重置</span>
            </Button>
            <Button size="lg" onClick={() => window.print()}>
              <Printer /> 导出 PDF
            </Button>
          </div>
        </div>
      </header>

      <section id="top" className="no-print mx-auto max-w-[1480px] px-5 py-7 lg:px-8 lg:py-9">
        <div className="mb-6 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">Change order builder</p>
            <h1 className="max-w-4xl text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">客户说“顺手再加一个”，别再免费做。</h1>
          </div>
          <p className="max-w-lg text-sm leading-6 text-muted-foreground">把临时需求、加价和延期影响写成双方都能确认的变更单。填写左侧，右侧实时生成。</p>
        </div>

        <div className="grid overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_26px_80px_rgba(32,37,54,0.11)] lg:grid-cols-[0.9fr_1.1fr]">
          <section className="border-b border-border bg-muted/30 p-5 sm:p-7 lg:border-b-0 lg:border-r">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div><p className="text-lg font-semibold">变更信息</p><p className="mt-1 text-sm text-muted-foreground">先记录范围，再确认钱和时间</p></div>
              <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">草稿自动保存</span>
            </div>

            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="客户名称" id="client"><Input id="client" value={order.client} onChange={(event) => update('client', event.target.value)} className="h-11 bg-background" /></Field>
                <Field label="服务方" id="provider"><Input id="provider" value={order.provider} onChange={(event) => update('provider', event.target.value)} className="h-11 bg-background" /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="原项目" id="project"><Input id="project" value={order.project} onChange={(event) => update('project', event.target.value)} className="h-11 bg-background" /></Field>
                <Field label="原合同 / 报价编号" id="reference"><Input id="reference" value={order.reference} onChange={(event) => update('reference', event.target.value)} className="h-11 bg-background" /></Field>
              </div>
              <Field label="原工作范围" id="original-scope"><Textarea id="original-scope" value={order.originalScope} onChange={(event) => update('originalScope', event.target.value)} className="min-h-20 bg-background" /></Field>

              <div className="rounded-2xl border border-primary/20 bg-primary/[0.045] p-4 sm:p-5">
                <div className="mb-4"><p className="font-semibold text-primary">本次变更</p><p className="mt-1 text-xs text-muted-foreground">写成可验收的具体交付，不使用“优化一下”等模糊表达</p></div>
                <div className="space-y-4">
                  <Field label="新增需求" id="change-title"><Input id="change-title" value={order.changeTitle} onChange={(event) => update('changeTitle', event.target.value)} className="h-11 bg-background" /></Field>
                  <Field label="新增工作与交付范围" id="change-detail"><Textarea id="change-detail" value={order.changeDetail} onChange={(event) => update('changeDetail', event.target.value)} className="min-h-28 bg-background" /></Field>
                  <Field label="变更原因" id="reason"><Input id="reason" value={order.reason} onChange={(event) => update('reason', event.target.value)} className="h-11 bg-background" /></Field>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="原项目总额" id="original-total"><Input id="original-total" type="number" min="0" value={order.originalTotal} onChange={(event) => update('originalTotal', Number(event.target.value))} className="h-11 bg-background text-right tabular-nums" /></Field>
                <Field label="新增费用" id="fee"><Input id="fee" type="number" min="0" value={order.fee} onChange={(event) => update('fee', Number(event.target.value))} className="h-11 bg-background text-right tabular-nums" /></Field>
                <Field label="顺延天数" id="days"><Input id="days" type="number" min="0" value={order.days} onChange={(event) => update('days', Number(event.target.value))} className="h-11 bg-background text-right tabular-nums" /></Field>
              </div>

              <Field label="新增费用付款方式" id="payment">
                <NativeSelect id="payment" value={order.payment} onChange={(event) => update('payment', event.target.value)} className="w-full [&>select]:h-11 [&>select]:bg-background">
                  <NativeSelectOption value="本变更费用 50% 确认后支付，50% 随原项目尾款支付。">50% 确认支付，50% 随尾款</NativeSelectOption>
                  <NativeSelectOption value="本变更费用在变更单确认后一次性支付。">确认后一次性支付</NativeSelectOption>
                  <NativeSelectOption value="本变更费用全部并入原项目下一付款节点。">并入原项目下一付款节点</NativeSelectOption>
                </NativeSelect>
              </Field>
              <Field label="开始执行条件" id="start-rule"><Input id="start-rule" value={order.startRule} onChange={(event) => update('startRule', event.target.value)} className="h-11 bg-background" /></Field>
              <Field label="保留条款" id="note"><Textarea id="note" value={order.note} onChange={(event) => update('note', event.target.value)} className="min-h-20 bg-background" /></Field>
            </div>
          </section>

          <section className="bg-[#202a43] p-4 sm:p-7 lg:p-9">
            <ChangeOrderPreview order={order} orderNumber={orderNumber} newTotal={newTotal} />
          </section>
        </div>

        <section id="pro-pack" className="mt-10 overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_20px_60px_rgba(32,37,54,0.08)]">
          <div className="grid lg:grid-cols-[1fr_0.78fr_310px]">
            <div className="p-7 sm:p-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"><PackageOpen className="size-4" /> ScopeGuard PRO · 已完成</div>
              <h2 className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">在线生成免费；3 套可编辑 Word 模板已完成，¥19。</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">设计、网站开发、顾问服务各 1 份，每份 2 页。范围、费用、工期、付款、验收边界与双方签署一次写清。</p>
              <div className="mt-5 grid gap-2 text-sm sm:grid-cols-3">
                {['3 份可编辑 Word 源文件', '共 6 页逐页质检', '字体、说明与团队商用授权'].map((item) => <div className="flex items-center gap-2" key={item}><Check className="size-4 text-primary" /> {item}</div>)}
              </div>
            </div>
            <figure className="border-t border-border bg-muted/30 p-5 lg:border-l lg:border-t-0">
              <img className="h-full min-h-52 w-full rounded-2xl border border-border bg-background object-cover shadow-sm" src="./pro-pack-preview.png" alt="ScopeGuard PRO 设计、网站开发、顾问服务三套 Word 需求变更单预览" width="1800" height="1200" loading="lazy" />
              <figcaption className="mt-2 text-center text-[11px] text-muted-foreground">真实模板预览 · 完整源文件不公开</figcaption>
            </figure>
            <div className="flex min-w-[310px] flex-col justify-center gap-3 border-t border-border bg-[#202a43] p-7 text-white lg:border-l lg:border-t-0">
              <Button size="lg" className="h-12 bg-accent px-6 text-accent-foreground hover:bg-accent/85" onClick={() => window.open('https://github.com/chenxiaolong-maxgent/scopeguard/issues/1', '_blank', 'noopener,noreferrer')}>
                ¥19 获取模板包 <ArrowRight />
              </Button>
              <p className="text-center text-[11px] leading-5 text-white/65">先登记，不自动扣款；确认支付后交付 ZIP。</p>
              <a className="text-center text-xs text-white/60 underline-offset-4 hover:text-white hover:underline" href="https://chenxiaolong-maxgent.github.io/offerflow/#pro-pack" target="_blank" rel="noreferrer">查看 ¥39 组合包</a>
            </div>
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-3 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p className="flex items-center gap-1.5"><ShieldCheck className="size-4 text-primary" /> 免费、免登录、客户数据不上传</p>
          <p>ScopeGuard 提供文书结构，不构成法律、税务或财务建议</p>
        </footer>
      </section>

      <div className="print-area hidden">
        <ChangeOrderPreview order={order} orderNumber={orderNumber} newTotal={newTotal} />
      </div>
    </main>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return <div className="space-y-2"><Label htmlFor={id}>{label}</Label>{children}</div>;
}

function ChangeOrderPreview({ order, orderNumber, newTotal }: { order: ChangeOrder; orderNumber: string; newTotal: number }) {
  return (
    <article className="change-paper mx-auto min-h-[960px] max-w-[760px] bg-[#fffef9] p-6 text-[#202a43] shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-9 lg:p-10">
      <div className="flex items-start justify-between gap-5 border-b-2 border-[#202a43] pb-6">
        <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Change order</p><h2 className="mt-2 text-3xl font-bold tracking-[-0.04em]">项目需求变更单</h2></div>
        <span className="rotate-[-4deg] border-2 border-primary px-3 py-2 text-sm font-black text-primary">待确认</span>
      </div>

      <div className="grid gap-5 border-b border-[#d9d6ca] py-6 text-sm sm:grid-cols-2">
        <Meta label="Client / 客户" value={order.client || '客户名称'} />
        <Meta label="Provider / 服务方" value={order.provider || '服务方名称'} />
        <Meta label="Project / 原项目" value={order.project || '项目名称'} />
        <Meta label="Reference / 原文件" value={order.reference || '原合同或报价编号'} />
        <Meta label="Change no. / 变更编号" value={orderNumber} />
        <Meta label="Date / 日期" value={today()} />
      </div>

      <PreviewSection number="01" title="原工作范围" english="Original scope">
        <p>{order.originalScope || '请填写原合同或报价单中的工作范围。'}</p>
      </PreviewSection>

      <PreviewSection number="02" title="本次变更" english="Requested change">
        <h3 className="font-bold text-[#202a43]">{order.changeTitle || '新增需求'}</h3>
        <p className="mt-2">{order.changeDetail || '请填写新增工作与交付范围。'}</p>
        <p className="mt-3 border-l-2 border-primary pl-3 text-xs"><strong>变更原因：</strong>{order.reason || '双方业务需求调整。'}</p>
      </PreviewSection>

      <PreviewSection number="03" title="商业影响" english="Commercial impact">
        <div className="grid gap-px bg-[#d9d6ca] sm:grid-cols-3">
          <Impact label="新增费用" english="Additional fee" value={money.format(order.fee)} />
          <Impact label="工期影响" english="Schedule impact" value={`顺延 ${order.days} 天`} />
          <Impact label="调整后总额" english="Revised total" value={money.format(newTotal)} accent />
        </div>
        <div className="mt-4 space-y-2 text-xs leading-5">
          <p><strong>付款：</strong>{order.payment}</p>
          <p><strong>执行：</strong>{order.startRule}</p>
        </div>
      </PreviewSection>

      <PreviewSection number="04" title="确认与签署" english="Approval">
        <p className="text-xs">{order.note}</p>
        <div className="mt-5 grid gap-px bg-[#d9d6ca] sm:grid-cols-2">
          <Signature label="服务方 / PROVIDER" name={order.provider} />
          <Signature label="客户方 / CLIENT" name={order.client} />
        </div>
      </PreviewSection>

      <div className="mt-7 flex items-center justify-between border-t border-[#e5e1d7] pt-4 text-[10px] text-[#85847d]">
        <span>使用 ScopeGuard 生成</span><span>{orderNumber}</span>
      </div>
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return <div><p className="text-[10px] uppercase tracking-widest text-[#77766f]">{label}</p><p className="mt-1 font-semibold">{value}</p></div>;
}

function PreviewSection({ number, title, english, children }: { number: string; title: string; english: string; children: React.ReactNode }) {
  return <section className="border-b border-[#e5e1d7] py-6 last:border-0"><div className="mb-4 flex items-baseline gap-3"><span className="text-xs font-black text-primary">{number}</span><h3 className="font-bold">{title}</h3><span className="text-[10px] uppercase tracking-wider text-[#77766f]">{english}</span></div><div className="whitespace-pre-line text-sm leading-6 text-[#596071]">{children}</div></section>;
}

function Impact({ label, english, value, accent = false }: { label: string; english: string; value: string; accent?: boolean }) {
  return <div className="bg-[#f5f1e7] p-4"><p className="text-[10px] text-[#77766f]">{label} · {english}</p><p className={`mt-1 text-base font-bold ${accent ? 'text-primary' : 'text-[#202a43]'}`}>{value}</p></div>;
}

function Signature({ label, name }: { label: string; name: string }) {
  return <div className="bg-[#f8f5ed] p-4 text-xs leading-7"><p className="font-bold text-[#202a43]">{label}</p><p>名称：{name || '________________'}</p><p>签字：________________</p><p>日期：________________</p></div>;
}
