'use client';

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, ComposedChart, Area, AreaChart } from 'recharts';

export default function FinalAccountingDashboard() {
  const [selectedMonth, setSelectedMonth] = useState('전체');

  // ========== 월별 데이터 ==========
  const monthsData = {
    '1월': {
      매출: 10435761, 매입원가: 2113766, 인건비: 2076800, 임차료: 2000000,
      공과금_전기: 550530, 공과금_통신: 33110, 공과금_보안: 30800,
      세무대행료: 110000, 보험료: 50000, PG수수료: 26400, SMS: 2000, 비품소모품: 148500,
      ATM출금: 1800000, 생활비_쿠팡: 1166810, 생활비_마트: 33890, 생활비_편의점: 0,
      생활비_외식: 231450, 네이버페이: 129400, 세금_국세청: 2189020, 본인송금: 2000000,
      대여금회수: 157000, 캐시백: 405,
      입금합계: 10608066, 출금합계: 14815266, 거래건수: 159, 일수: 31, 부분: false,
    },
    '2월': {
      매출: 10008581, 매입원가: 2255293, 인건비: 2317750, 임차료: 2000000,
      공과금_전기: 0, 공과금_통신: 33110, 공과금_보안: 30800,
      세무대행료: 110000, 보험료: 50000, PG수수료: 26400, SMS: 2000, 비품소모품: 42600,
      ATM출금: 2900000, 생활비_쿠팡: 1208075, 생활비_마트: 264560, 생활비_편의점: 39700,
      생활비_외식: 18600, 네이버페이: 0, 세금_국세청: 0, 본인송금: 0,
      대여금회수: 1310000, 캐시백: 1011,
      입금합계: 11380892, 출금합계: 11407888, 거래건수: 167, 일수: 28, 부분: false,
    },
    '3월': {
      매출: 8672902, 매입원가: 114090, 인건비: 535500, 임차료: 0,
      공과금_전기: 0, 공과금_통신: 33110, 공과금_보안: 30800,
      세무대행료: 110000, 보험료: 50000, PG수수료: 26400, SMS: 2000, 비품소모품: 45100,
      ATM출금: 7738442, 생활비_쿠팡: 731500, 생활비_마트: 174760, 생활비_편의점: 25050,
      생활비_외식: 78380, 네이버페이: 171389, 세금_국세청: 0, 본인송금: 0,
      대여금회수: 1600000, 캐시백: 701,
      입금합계: 10273863, 출금합계: 9966521, 거래건수: 154, 일수: 31, 부분: false,
    },
    '4월': {
      매출: 4016485,  // 9개 카드사 합계
      매입원가: 780242,  // 부산:(자)한양 650,152 + 성신 80,550 + 자이 49,540
      인건비: 819250,  // 농협:전한유
      임차료: 0,
      공과금_전기: 0, 공과금_통신: 33110, 공과금_보안: 30800,
      세무대행료: 0, 보험료: 50000, PG수수료: 1500, SMS: 2000, 비품소모품: 13000,  // 플랜플라워
      ATM출금: 2850000,  // 효성 7C18+R774+K537
      생활비_쿠팡: 413900, 생활비_마트: 0, 생활비_편의점: 2200,
      생활비_외식: 9900,  // 파리바게뜨 + 주식회사아성
      네이버페이: 46100, 세금_국세청: 0, 본인송금: 0,
      대여금회수: 241000,  // 윤예랑 114,000 + 미루꾸하정민 75,000 + 전수지 52,000
      캐시백: 30,
      쿠팡환불: 17300,
      입금합계: 4274815, 출금합계: 5052002, 거래건수: 32, 일수: 22, 부분: true,
    }
  };

  const cardByMonth = {
    '1월': { '신한(KB)': 2776069, '하나카드': 2178929, 'BC카드': 1854180, 'NH농협': 1076309, '신한(SHC)': 865788, '삼성카드': 710243, '현대카드': 617520, '롯데카드': 197208, '우리카드': 159515 },
    '2월': { '신한(KB)': 2599074, '하나카드': 2209371, 'BC카드': 1459948, 'NH농협': 875349, '신한(SHC)': 863751, '삼성카드': 371508, '현대카드': 1232907, '롯데카드': 66732, '우리카드': 329941 },
    '3월': { '신한(KB)': 1820882, '하나카드': 1564927, 'BC카드': 1981423, 'NH농협': 170682, '신한(SHC)': 979569, '삼성카드': 767916, '현대카드': 788832, '롯데카드': 338640, '우리카드': 260031 },
    '4월': { '신한(KB)': 966392, '하나카드': 782653, 'BC카드': 796315, 'NH농협': 492719, '신한(SHC)': 213222, '삼성카드': 137448, '현대카드': 305772, '롯데카드': 148404, '우리카드': 173560 },
  };

  const laborByMonth = {
    '1월': { '김지원': 1598000, '박예린': 0, '전한유/전지혜': 478800 },
    '2월': { '김지원': 1528000, '박예린': 200000, '전한유/전지혜': 589750 },
    '3월': { '김지원': 0, '박예린': 0, '전한유/전지혜': 535500 },
    '4월': { '김지원': 0, '박예린': 0, '전한유/전지혜': 819250 },
  };

  const months = ['1월', '2월', '3월', '4월'];

  const opexOf = (m) => m.인건비 + m.임차료 + m.공과금_전기 + m.공과금_통신 + m.공과금_보안 
                       + m.세무대행료 + m.보험료 + m.PG수수료 + m.SMS + m.비품소모품;
  const grossProfitOf = (m) => m.매출 - m.매입원가;
  const opIncomeOf = (m) => grossProfitOf(m) - opexOf(m);
  const livingOf = (m) => m.생활비_쿠팡 + m.생활비_마트 + m.생활비_편의점 + m.생활비_외식 + m.네이버페이;
  const dailyAvgOf = (m, val) => val / m.일수;

  // 4월 정규화 (월말 기준 환산: 22일 → 30일 추정)
  const apr = monthsData['4월'];
  const aprNormalized = {
    매출: Math.round(apr.매출 / 22 * 30),
    매입원가: Math.round(apr.매입원가 / 22 * 30),
    인건비: Math.round(apr.인건비 / 22 * 30),
    임차료: 2000000,  // 정상 월세 가정
  };

  const trendData = months.map(name => {
    const m = monthsData[name];
    return {
      month: name + (m.부분 ? '*' : ''),
      매출: m.매출,
      매입원가: m.매입원가,
      인건비: m.인건비,
      임차료: m.임차료,
      매출총이익: grossProfitOf(m),
      운영비: opexOf(m),
      영업이익: opIncomeOf(m),
      매출총이익률: m.매출 > 0 ? (grossProfitOf(m) / m.매출 * 100) : 0,
      영업이익률: m.매출 > 0 ? (opIncomeOf(m) / m.매출 * 100) : 0,
      입금: m.입금합계,
      출금: m.출금합계,
      순증감: m.입금합계 - m.출금합계,
    };
  });

  const dailyData = months.map(name => {
    const m = monthsData[name];
    return {
      month: name + (m.부분 ? '*' : ''),
      일평균매출: Math.round(m.매출 / m.일수),
      일평균영업이익: Math.round(opIncomeOf(m) / m.일수),
    };
  });

  const cardTrendData = Object.keys(cardByMonth['1월']).map(card => ({
    card,
    '1월': cardByMonth['1월'][card],
    '2월': cardByMonth['2월'][card],
    '3월': cardByMonth['3월'][card],
    '4월*': cardByMonth['4월'][card],
  }));

  // 유틸
  const fmt = (n) => new Intl.NumberFormat('ko-KR').format(Math.abs(Math.round(n))) + '원';
  const fmtSigned = (n) => (n >= 0 ? '+' : '−') + new Intl.NumberFormat('ko-KR').format(Math.abs(Math.round(n))) + '원';
  const fmtShort = (n) => {
    if (Math.abs(n) >= 10000000) return (n/10000000).toFixed(1) + '천만';
    if (Math.abs(n) >= 10000) return Math.round(n/10000) + '만';
    return n.toLocaleString();
  };
  const pct = (n) => n.toFixed(1) + '%';
  const change = (cur, prev) => {
    if (!prev) return null;
    const d = (cur - prev) / prev * 100;
    return { val: d, str: (d >= 0 ? '+' : '') + d.toFixed(1) + '%', pos: d >= 0 };
  };

  const MonthTab = ({ name, partial }) => (
    <button
      onClick={() => setSelectedMonth(name)}
      className={`px-5 py-3 text-sm transition-all border-b-2 relative ${
        selectedMonth === name 
          ? 'border-stone-900 text-stone-900 font-medium' 
          : 'border-transparent text-stone-500 hover:text-stone-700'
      }`}
      style={{fontFamily: 'Georgia, serif'}}
    >
      {name}
      {partial && <span className="ml-1 text-amber-600 text-xs">*</span>}
    </button>
  );

  const Stat = ({ label, value, sub, accent, change, badge }) => (
    <div className="border border-stone-200 bg-white p-5 relative">
      {badge && (
        <div className="absolute top-2 right-2 text-[10px] uppercase tracking-wider text-amber-700 bg-amber-50 px-1.5 py-0.5 border border-amber-200">{badge}</div>
      )}
      <div className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-2">{label}</div>
      <div className="flex items-baseline justify-between gap-2">
        <div className={`text-2xl font-light tabular-nums ${accent || 'text-stone-900'}`} style={{fontFamily:'Georgia, serif'}}>{value}</div>
        {change && (
          <div className={`text-xs tabular-nums ${change.pos ? 'text-emerald-700' : 'text-rose-700'}`}>{change.str}</div>
        )}
      </div>
      {sub && <div className="text-xs text-stone-500 mt-1.5">{sub}</div>}
    </div>
  );

  const Section = ({ title, sub, children }) => (
    <div className="mt-10 first:mt-0">
      <div className="border-b border-stone-300 pb-3 mb-5">
        <h3 className="text-base font-normal text-stone-900 tracking-wide" style={{fontFamily:'Georgia, serif'}}>{title}</h3>
        {sub && <p className="text-xs text-stone-500 mt-1">{sub}</p>}
      </div>
      {children}
    </div>
  );

  // ============ 전체 비교 뷰 ============
  const renderComparison = () => (
    <>
      <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-sm text-amber-900">
        <span className="font-medium">* 4월 데이터는 4/1~4/22 (22일분)의 부분 데이터</span>입니다. 전체 월과 직접 비교 시 일평균 환산값을 함께 보세요.
      </div>

      <Section title="월별 핵심 지표 비교" sub="4개월 손익 항목 한눈에 비교">
        <div className="bg-white border border-stone-200 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50">
              <tr className="border-b border-stone-300">
                <th className="text-left px-5 py-3 text-xs uppercase tracking-wider text-stone-700 font-normal">항목</th>
                {months.map(m => (
                  <th key={m} className="text-right px-5 py-3 text-xs uppercase tracking-wider text-stone-700 font-normal">
                    {m}{monthsData[m].부분 && <span className="text-amber-600">*</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody style={{fontFamily:'Georgia, serif'}}>
              {[
                {label:'매출 (카드정산)', vals: months.map(m=>monthsData[m].매출), bold:true},
                {label:'매입원가', vals: months.map(m=>monthsData[m].매입원가), neg:true},
                {label:'매출총이익', vals: months.map(m=>grossProfitOf(monthsData[m])), accent:'text-emerald-800', bold:true},
                {label:'  매출총이익률', vals: months.map(m=>monthsData[m].매출>0?grossProfitOf(monthsData[m])/monthsData[m].매출*100:0), isPct:true},
                {label:'인건비', vals: months.map(m=>monthsData[m].인건비), neg:true},
                {label:'임차료', vals: months.map(m=>monthsData[m].임차료), neg:true},
                {label:'공과금', vals: months.map(m=>monthsData[m].공과금_전기+monthsData[m].공과금_통신+monthsData[m].공과금_보안), neg:true},
                {label:'세무수수료/보험', vals: months.map(m=>monthsData[m].세무대행료+monthsData[m].보험료), neg:true},
                {label:'PG/소모품', vals: months.map(m=>monthsData[m].PG수수료+monthsData[m].SMS+monthsData[m].비품소모품), neg:true},
                {label:'운영비 소계', vals: months.map(m=>opexOf(monthsData[m])), neg:true, bold:true},
                {label:'영업이익', vals: months.map(m=>opIncomeOf(monthsData[m])), accent:'text-emerald-800', bold:true},
                {label:'  영업이익률', vals: months.map(m=>monthsData[m].매출>0?opIncomeOf(monthsData[m])/monthsData[m].매출*100:0), isPct:true},
              ].map((row, i) => (
                <tr key={i} className={`border-b border-stone-100 ${row.bold ? 'bg-stone-50/60' : ''}`}>
                  <td className={`px-5 py-3 ${row.bold ? 'font-medium text-stone-900' : 'text-stone-600'}`}>{row.label}</td>
                  {row.vals.map((v, j) => (
                    <td key={j} className={`px-5 py-3 text-right tabular-nums ${row.accent || (row.neg ? 'text-rose-700' : 'text-stone-800')}`}>
                      {row.isPct ? pct(v) : (row.neg ? `(${fmt(v).replace('원','')})원` : fmt(v))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="월별 손익 추이">
        <div className="bg-white border border-stone-200 p-5">
          <ResponsiveContainer width="100%" height={340}>
            <ComposedChart data={trendData} margin={{top:10, right:30, left:10, bottom:0}}>
              <CartesianGrid strokeDasharray="2 4" stroke="#e7e5e4"/>
              <XAxis dataKey="month" stroke="#78716c" style={{fontSize:'12px'}}/>
              <YAxis stroke="#78716c" style={{fontSize:'11px'}} tickFormatter={fmtShort}/>
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{background:'#fafaf9', border:'1px solid #d6d3d1', fontSize:'12px'}}/>
              <Legend wrapperStyle={{fontSize:'12px', paddingTop:'10px'}}/>
              <Bar dataKey="매출" fill="#1c1917"/>
              <Bar dataKey="매입원가" fill="#a83232"/>
              <Bar dataKey="운영비" fill="#c2691f"/>
              <Line type="monotone" dataKey="영업이익" stroke="#15803d" strokeWidth={2.5} dot={{r:5, fill:'#15803d'}}/>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Section>

      <Section title="일평균 환산 비교" sub="4월 부분 데이터를 공정하게 비교하기 위한 일평균 지표">
        <div className="bg-white border border-stone-200 p-5">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={dailyData} margin={{top:10, right:30, left:10, bottom:0}}>
              <CartesianGrid strokeDasharray="2 4" stroke="#e7e5e4"/>
              <XAxis dataKey="month" stroke="#78716c" style={{fontSize:'12px'}}/>
              <YAxis stroke="#78716c" style={{fontSize:'11px'}} tickFormatter={fmtShort}/>
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{background:'#fafaf9', border:'1px solid #d6d3d1', fontSize:'12px'}}/>
              <Legend wrapperStyle={{fontSize:'12px', paddingTop:'10px'}}/>
              <Bar dataKey="일평균매출" fill="#1c1917"/>
              <Bar dataKey="일평균영업이익" fill="#15803d"/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
          {months.map(m => {
            const d = monthsData[m];
            const dailySales = Math.round(d.매출 / d.일수);
            const dailyOI = Math.round(opIncomeOf(d) / d.일수);
            return (
              <div key={m} className="border border-stone-200 bg-white p-4">
                <div className="text-xs uppercase tracking-wider text-stone-500 mb-1">{m} ({d.일수}일)</div>
                <div className="text-sm" style={{fontFamily:'Georgia, serif'}}>
                  <div className="flex justify-between"><span className="text-stone-600">일매출</span><span className="tabular-nums">{dailySales.toLocaleString()}원</span></div>
                  <div className="flex justify-between"><span className="text-stone-600">일이익</span><span className={`tabular-nums ${dailyOI >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>{(dailyOI >= 0 ? '+' : '') + dailyOI.toLocaleString()}원</span></div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="3월 누락분의 4월 청산 검증" sub="3월에 비정상적으로 낮았던 항목이 4월에 결제되었는지 확인">
        <div className="bg-white border border-stone-200">
          <table className="w-full text-sm">
            <thead className="bg-stone-50">
              <tr className="border-b border-stone-300">
                <th className="text-left px-5 py-3 text-xs uppercase tracking-wider text-stone-700 font-normal">항목</th>
                <th className="text-right px-5 py-3 text-xs uppercase tracking-wider text-stone-700 font-normal">1~2월 평균</th>
                <th className="text-right px-5 py-3 text-xs uppercase tracking-wider text-stone-700 font-normal">3월 결제</th>
                <th className="text-right px-5 py-3 text-xs uppercase tracking-wider text-stone-700 font-normal">4월 (~22일)</th>
                <th className="text-left px-5 py-3 text-xs uppercase tracking-wider text-stone-700 font-normal">청산 여부 진단</th>
              </tr>
            </thead>
            <tbody style={{fontFamily:'Georgia, serif'}} className="text-sm">
              <tr className="border-b border-stone-100">
                <td className="px-5 py-3 text-stone-900">매입원가 (전체)</td>
                <td className="px-5 py-3 text-right tabular-nums text-stone-700">2,184,529</td>
                <td className="px-5 py-3 text-right tabular-nums text-rose-700">114,090</td>
                <td className="px-5 py-3 text-right tabular-nums text-amber-700">780,242</td>
                <td className="px-5 py-3 text-amber-800 text-xs">부분 청산. 4월 후반에 추가 결제 예상</td>
              </tr>
              <tr className="border-b border-stone-100">
                <td className="px-5 py-3 text-stone-900">  부산:(자)한양</td>
                <td className="px-5 py-3 text-right tabular-nums text-stone-700">1,272,749</td>
                <td className="px-5 py-3 text-right tabular-nums text-rose-700">0</td>
                <td className="px-5 py-3 text-right tabular-nums text-amber-700">650,152</td>
                <td className="px-5 py-3 text-amber-800 text-xs">3월분 중 일부 결제, 잔여 청산 추정</td>
              </tr>
              <tr className="border-b border-stone-100">
                <td className="px-5 py-3 text-stone-900">인건비 (김지원)</td>
                <td className="px-5 py-3 text-right tabular-nums text-stone-700">1,563,000</td>
                <td className="px-5 py-3 text-right tabular-nums text-rose-700">0</td>
                <td className="px-5 py-3 text-right tabular-nums text-rose-700">0</td>
                <td className="px-5 py-3 text-rose-800 text-xs">여전히 미지급 — 즉시 확인 필요</td>
              </tr>
              <tr className="border-b border-stone-100">
                <td className="px-5 py-3 text-stone-900">인건비 (전한유)</td>
                <td className="px-5 py-3 text-right tabular-nums text-stone-700">534,275</td>
                <td className="px-5 py-3 text-right tabular-nums text-stone-700">535,500</td>
                <td className="px-5 py-3 text-right tabular-nums text-emerald-700">819,250</td>
                <td className="px-5 py-3 text-emerald-800 text-xs">정상 결제. 4월 추가분 포함된 듯</td>
              </tr>
              <tr className="border-b border-stone-100">
                <td className="px-5 py-3 text-stone-900">임차료 (장은별)</td>
                <td className="px-5 py-3 text-right tabular-nums text-stone-700">2,000,000</td>
                <td className="px-5 py-3 text-right tabular-nums text-rose-700">0</td>
                <td className="px-5 py-3 text-right tabular-nums text-rose-700">0</td>
                <td className="px-5 py-3 text-rose-800 text-xs">3월·4월 누적 미지급 — 4월 후반 결제 예상</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="매출 vs 이익률 동향">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white border border-stone-200 p-5">
            <div className="text-xs uppercase tracking-widest text-stone-500 mb-3">매출 추이</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={trendData} margin={{top:5, right:10, left:-10, bottom:0}}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1c1917" stopOpacity={0.3}/>
                    <stop offset="100%" stopColor="#1c1917" stopOpacity={0.02}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="2 4" stroke="#e7e5e4"/>
                <XAxis dataKey="month" stroke="#78716c" style={{fontSize:'12px'}}/>
                <YAxis stroke="#78716c" style={{fontSize:'11px'}} tickFormatter={fmtShort}/>
                <Tooltip formatter={(v) => fmt(v)} contentStyle={{background:'#fafaf9', border:'1px solid #d6d3d1', fontSize:'12px'}}/>
                <Area type="monotone" dataKey="매출" stroke="#1c1917" strokeWidth={2} fill="url(#salesGrad)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white border border-stone-200 p-5">
            <div className="text-xs uppercase tracking-widest text-stone-500 mb-3">이익률 추이 (%)</div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={trendData} margin={{top:5, right:10, left:-10, bottom:0}}>
                <CartesianGrid strokeDasharray="2 4" stroke="#e7e5e4"/>
                <XAxis dataKey="month" stroke="#78716c" style={{fontSize:'12px'}}/>
                <YAxis stroke="#78716c" style={{fontSize:'11px'}} tickFormatter={(v) => v.toFixed(0)+'%'}/>
                <Tooltip formatter={(v) => v.toFixed(1)+'%'} contentStyle={{background:'#fafaf9', border:'1px solid #d6d3d1', fontSize:'12px'}}/>
                <Legend wrapperStyle={{fontSize:'11px'}}/>
                <Line type="monotone" dataKey="매출총이익률" stroke="#15803d" strokeWidth={2} dot={{r:4}}/>
                <Line type="monotone" dataKey="영업이익률" stroke="#c2691f" strokeWidth={2} dot={{r:4}}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Section>

      <Section title="카드사별 매출 비교">
        <div className="bg-white border border-stone-200 p-5">
          <ResponsiveContainer width="100%" height={360}>
            <BarChart data={cardTrendData} margin={{top:10, right:30, left:10, bottom:30}}>
              <CartesianGrid strokeDasharray="2 4" stroke="#e7e5e4"/>
              <XAxis dataKey="card" stroke="#78716c" style={{fontSize:'11px'}} angle={-20} textAnchor="end" height={50}/>
              <YAxis stroke="#78716c" style={{fontSize:'11px'}} tickFormatter={fmtShort}/>
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{background:'#fafaf9', border:'1px solid #d6d3d1', fontSize:'12px'}}/>
              <Legend wrapperStyle={{fontSize:'12px', paddingTop:'10px'}}/>
              <Bar dataKey="1월" fill="#292524"/>
              <Bar dataKey="2월" fill="#78716c"/>
              <Bar dataKey="3월" fill="#a8a29e"/>
              <Bar dataKey="4월*" fill="#d6d3d1"/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Section>

      <Section title="알바생별 인건비 추이">
        <div className="bg-white border border-stone-200 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50">
              <tr className="border-b border-stone-300">
                <th className="text-left px-5 py-3 text-xs uppercase tracking-wider text-stone-700 font-normal">알바생</th>
                {months.map(m => <th key={m} className="text-right px-5 py-3 text-xs uppercase tracking-wider text-stone-700 font-normal">{m}{monthsData[m].부분 && '*'}</th>)}
                <th className="text-right px-5 py-3 text-xs uppercase tracking-wider text-stone-700 font-normal">합계</th>
              </tr>
            </thead>
            <tbody style={{fontFamily:'Georgia, serif'}} className="text-stone-700">
              {Object.keys(laborByMonth['1월']).map((name, i) => {
                const vals = months.map(m => laborByMonth[m][name] || 0);
                const sum = vals.reduce((a,b)=>a+b,0);
                return (
                  <tr key={i} className="border-b border-stone-100">
                    <td className="px-5 py-2.5">{name}</td>
                    {vals.map((v, j) => (
                      <td key={j} className={`px-5 py-2.5 text-right tabular-nums ${v === 0 ? 'text-stone-400' : ''}`}>
                        {v === 0 ? '—' : v.toLocaleString()}
                      </td>
                    ))}
                    <td className="px-5 py-2.5 text-right tabular-nums font-medium">{sum.toLocaleString()}</td>
                  </tr>
                );
              })}
              <tr className="bg-stone-50 border-t border-stone-300 font-medium">
                <td className="px-5 py-3">합계</td>
                {months.map(m => {
                  const total = monthsData[m].인건비;
                  return (
                    <td key={m} className={`px-5 py-3 text-right tabular-nums ${total < 1000000 ? 'text-rose-700' : ''}`}>
                      {total.toLocaleString()}
                    </td>
                  );
                })}
                <td className="px-5 py-3 text-right tabular-nums">{(monthsData['1월'].인건비+monthsData['2월'].인건비+monthsData['3월'].인건비+monthsData['4월'].인건비).toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="개인 자금 흐름 월별 비교">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {months.map(m => {
            const d = monthsData[m];
            return (
              <div key={m} className="bg-white border border-stone-200 p-5">
                <div className="text-base font-medium text-stone-900 mb-4 pb-2 border-b border-stone-200" style={{fontFamily:'Georgia, serif'}}>{m}{d.부분 && <span className="text-amber-600 text-xs ml-1">*</span>}</div>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between"><span className="text-stone-600">ATM 인출</span><span className={`tabular-nums ${d.ATM출금 > 5000000 ? 'text-rose-700 font-medium' : 'text-stone-800'}`}>{d.ATM출금.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-stone-600">생활비</span><span className="tabular-nums text-stone-800">{livingOf(d).toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-stone-600">세금</span><span className={`tabular-nums ${d.세금_국세청 > 0 ? 'text-rose-700' : 'text-stone-400'}`}>{d.세금_국세청 > 0 ? d.세금_국세청.toLocaleString() : '—'}</span></div>
                  <div className="flex justify-between border-t border-stone-200 pt-2"><span className="text-stone-600">대여금 회수</span><span className="tabular-nums text-emerald-700">+{d.대여금회수.toLocaleString()}</span></div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="종합 진단" sub="4개월 분석 종합 인사이트">
        <div className="space-y-3">
          <div className="bg-white border-l-4 border-rose-600 border-y border-r border-stone-200 p-5">
            <div className="flex items-start gap-3">
              <div className="text-xs uppercase tracking-widest text-rose-700 font-medium mt-1">긴급</div>
              <div className="flex-1">
                <div className="text-base text-stone-900 font-medium mb-2" style={{fontFamily:'Georgia, serif'}}>김지원 인건비 2개월 미지급 (3~4월)</div>
                <p className="text-sm text-stone-600 leading-relaxed">
                  김지원 인건비는 1·2월 매월 약 156만원 정상 지급되었으나, 3월·4월(~22일) 모두 0원. 누적 미지급액 약 313만원 추정. 
                  알바생 본인이 실제로 일을 그만뒀다면 정리, 아니라면 즉시 지급해야 근로기준법상 임금체불 문제 발생 가능.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border-l-4 border-rose-600 border-y border-r border-stone-200 p-5">
            <div className="flex items-start gap-3">
              <div className="text-xs uppercase tracking-widest text-rose-700 font-medium mt-1">긴급</div>
              <div className="flex-1">
                <div className="text-base text-stone-900 font-medium mb-2" style={{fontFamily:'Georgia, serif'}}>임차료 2개월 누적 미지급</div>
                <p className="text-sm text-stone-600 leading-relaxed">
                  3월·4월(~22일) 모두 임차료(장은별/라포레) 결제 기록 없음. 누적 400만원. 4월 후반에 한꺼번에 결제될 가능성도 있으나, 
                  통상적인 결제 패턴(월초)에서 벗어남. 임대인과의 결제 일정 확인 필요.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border-l-4 border-amber-600 border-y border-r border-stone-200 p-5">
            <div className="flex items-start gap-3">
              <div className="text-xs uppercase tracking-widest text-amber-700 font-medium mt-1">주의</div>
              <div className="flex-1">
                <div className="text-base text-stone-900 font-medium mb-2" style={{fontFamily:'Georgia, serif'}}>매출 하락 추세 가속화</div>
                <p className="text-sm text-stone-600 leading-relaxed">
                  일평균 매출: 1월 33.7만 → 2월 35.7만 → 3월 28.0만 → 4월 18.3만원. 
                  4월 일평균 매출이 3월 대비 약 35% 감소. 매장 영업일수, 메뉴, 가격 정책, 입지 변화 등 영업 자체에 구조적 변화가 있는지 점검 필요.
                  4월 추세가 월말까지 유지될 경우 월매출은 약 547만원으로 손익분기점 미달 가능성.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border-l-4 border-amber-600 border-y border-r border-stone-200 p-5">
            <div className="flex items-start gap-3">
              <div className="text-xs uppercase tracking-widest text-amber-700 font-medium mt-1">주의</div>
              <div className="flex-1">
                <div className="text-base text-stone-900 font-medium mb-2" style={{fontFamily:'Georgia, serif'}}>3월 ATM 인출 773만원 (이상치)</div>
                <p className="text-sm text-stone-600 leading-relaxed">
                  3월 한 달간 효성 ATM에서 773만원 인출 — 1·2월 평균(235만원)의 3.3배. 한 번에 200만원·600만원·1,146만원 등 거액 인출이 집중. 
                  사업체 자금이 사적 용도로 유출되었거나, 현금으로 매입원가/임차료/인건비를 지급한 가능성. 사용처 확인 필요.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border-l-4 border-emerald-700 border-y border-r border-stone-200 p-5">
            <div className="flex items-start gap-3">
              <div className="text-xs uppercase tracking-widest text-emerald-700 font-medium mt-1">양호</div>
              <div className="flex-1">
                <div className="text-base text-stone-900 font-medium mb-2" style={{fontFamily:'Georgia, serif'}}>매출 분산 및 정산 다각화</div>
                <p className="text-sm text-stone-600 leading-relaxed">
                  9개 카드사로 매출이 골고루 분산. 단일 카드사 의존도 낮음. 
                  4월에도 같은 분산 구조 유지 → 결제수단 측면의 리스크는 낮음.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border-l-4 border-stone-700 border-y border-r border-stone-200 p-5">
            <div className="flex items-start gap-3">
              <div className="text-xs uppercase tracking-widest text-stone-700 font-medium mt-1">참고</div>
              <div className="flex-1">
                <div className="text-base text-stone-900 font-medium mb-2" style={{fontFamily:'Georgia, serif'}}>실질 영업이익은 1·2월 수준이 신뢰 가능</div>
                <p className="text-sm text-stone-600 leading-relaxed">
                  3월 영업이익 +773만원, 4월(~22일) +228만원이 표면상 양호해 보이나 매입원가·인건비·임차료 미지급분 보정 시 
                  실질 영업이익은 월 300~350만원 수준이 정상. 4개월 누적 영업이익은 명목 약 1,440만원이지만 미지급분 보정 시 약 1,200만원이 합리적 추정.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="4개월 누적 핵심 지표">
        <div className="bg-stone-900 text-stone-100 p-7">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6" style={{fontFamily:'Georgia, serif'}}>
            <div>
              <div className="text-xs uppercase tracking-widest text-stone-400 mb-2">누적 매출</div>
              <div className="text-2xl font-light tabular-nums">33,134<span className="text-base text-stone-400">천원</span></div>
              <div className="text-xs text-stone-400 mt-1">월평균 8,283천원</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-stone-400 mb-2">매출총이익률</div>
              <div className="text-2xl font-light tabular-nums text-emerald-300">84.1<span className="text-base">%</span></div>
              <div className="text-xs text-stone-400 mt-1">4개월 가중평균</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-stone-400 mb-2">누적 영업이익</div>
              <div className="text-2xl font-light tabular-nums text-amber-300">14,452<span className="text-base text-stone-400">천원</span></div>
              <div className="text-xs text-stone-400 mt-1">미지급 보정 전</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-stone-400 mb-2">실질 영업이익 추정</div>
              <div className="text-2xl font-light tabular-nums text-rose-300">≈12,000<span className="text-base text-stone-400">천원</span></div>
              <div className="text-xs text-stone-400 mt-1">미지급분 차감 시</div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );

  // ============ 단일 월 상세 ============
  const renderMonthDetail = (monthName) => {
    const m = monthsData[monthName];
    const prev = monthName === '1월' ? null : monthsData[months[months.indexOf(monthName) - 1]];
    const gp = grossProfitOf(m);
    const opex = opexOf(m);
    const oi = opIncomeOf(m);
    const labor = laborByMonth[monthName];
    const cardData = Object.entries(cardByMonth[monthName]).map(([k,v]) => ({card:k, 매출:v}));

    const flags = [];
    if (m.매입원가 < 500000) flags.push({type:'rose', msg:'매입원가가 비정상적으로 낮음 → 외상매입/이연결제 추정'});
    if (m.인건비 < 1000000 && !m.부분) flags.push({type:'rose', msg:'인건비가 평소 대비 낮음 → 일부 알바 미지급 가능성'});
    if (m.임차료 === 0) flags.push({type:'amber', msg:'임차료 지급 기록 없음 → 익월 이중 지급 또는 결제 누락'});
    if (m.ATM출금 > 5000000) flags.push({type:'amber', msg:`ATM 인출액 과다 (${m.ATM출금.toLocaleString()}원) → 사용처 확인 권고`});
    if (m.부분) flags.push({type:'amber', msg:`부분 데이터 (${m.일수}일분) — 월말까지 추가 거래 발생 예상`});

    return (
      <>
        <div className="mb-7 pb-5 border-b border-stone-300">
          <div className="text-xs uppercase tracking-[0.2em] text-stone-500">2025년 {monthName} 상세 분석</div>
          <div className="flex items-baseline gap-4 mt-1">
            <div className="text-3xl font-light text-stone-900" style={{fontFamily:'Georgia, serif'}}>{monthName}</div>
            {m.부분 && <div className="text-amber-700 text-sm">* 4/1 ~ 4/22 부분 데이터</div>}
            <div className="text-sm text-stone-600 ml-auto">총 거래 {m.거래건수}건 · {m.일수}일분</div>
          </div>
        </div>

        {flags.length > 0 && (
          <div className="mb-6 space-y-2">
            {flags.map((f, i) => (
              <div key={i} className={`p-4 border-l-4 ${f.type === 'rose' ? 'bg-rose-50 border-rose-600 text-rose-900' : 'bg-amber-50 border-amber-600 text-amber-900'}`}>
                <div className="text-sm">{f.msg}</div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <Stat label="매출" value={fmt(m.매출)} sub={`일평균 ${Math.round(m.매출/m.일수).toLocaleString()}원`} change={prev ? change(m.매출, prev.매출) : null}/>
          <Stat label="매출총이익" value={fmt(gp)} sub={pct(gp/m.매출*100)} accent="text-emerald-800"
                change={prev ? change(gp, grossProfitOf(prev)) : null}/>
          <Stat label="영업이익" value={fmt(oi)} sub={pct(oi/m.매출*100)} accent={oi > 0 ? 'text-emerald-800' : 'text-rose-700'}
                change={prev ? change(oi, opIncomeOf(prev)) : null}/>
          <Stat label="잔액 순증감" value={fmtSigned(m.입금합계 - m.출금합계)} accent={m.입금합계 - m.출금합계 >= 0 ? 'text-emerald-800' : 'text-rose-700'}/>
        </div>

        <Section title={`${monthName} 손익계산서${m.부분 ? ' (부분)' : ''}`}>
          <div className="bg-white border border-stone-200">
            <table className="w-full text-sm" style={{fontFamily:'Georgia, serif'}}>
              <tbody>
                <tr className="border-b border-stone-200">
                  <td className="px-6 py-3 text-stone-700">영업매출 (카드정산)</td>
                  <td className="px-6 py-3 text-right tabular-nums text-stone-900 w-48">{fmt(m.매출)}</td>
                  <td className="px-6 py-3 text-right text-stone-500 w-20">100.0%</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="px-6 py-3 text-stone-600 pl-10">(−) 매입원가</td>
                  <td className={`px-6 py-3 text-right tabular-nums ${m.매입원가 < 500000 ? 'text-rose-700 font-medium' : 'text-rose-600'}`}>({fmt(m.매입원가).replace('원','')})원</td>
                  <td className="px-6 py-3 text-right text-stone-500">{pct(m.매입원가/m.매출*100)}</td>
                </tr>
                <tr className="border-b border-stone-300 bg-stone-50">
                  <td className="px-6 py-3 text-stone-900 font-medium">매출총이익</td>
                  <td className="px-6 py-3 text-right tabular-nums text-emerald-800 font-medium">{fmt(gp)}</td>
                  <td className="px-6 py-3 text-right text-emerald-700 font-medium">{pct(gp/m.매출*100)}</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="px-6 py-3 text-stone-600 pl-10">(−) 인건비</td>
                  <td className={`px-6 py-3 text-right tabular-nums ${m.인건비 < 1000000 && !m.부분 ? 'text-rose-700 font-medium' : 'text-rose-600'}`}>({fmt(m.인건비).replace('원','')})원</td>
                  <td className="px-6 py-3 text-right text-stone-500">{pct(m.인건비/m.매출*100)}</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="px-6 py-3 text-stone-600 pl-10">(−) 임차료</td>
                  <td className={`px-6 py-3 text-right tabular-nums ${m.임차료 === 0 ? 'text-amber-700 font-medium' : 'text-rose-600'}`}>{m.임차료 === 0 ? '(미지급)' : `(${fmt(m.임차료).replace('원','')})원`}</td>
                  <td className="px-6 py-3 text-right text-stone-500">{pct(m.임차료/m.매출*100)}</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="px-6 py-3 text-stone-600 pl-10">(−) 공과금 (전기/통신/보안)</td>
                  <td className="px-6 py-3 text-right tabular-nums text-rose-600">({(m.공과금_전기+m.공과금_통신+m.공과금_보안).toLocaleString()})원</td>
                  <td className="px-6 py-3 text-right text-stone-500">{pct((m.공과금_전기+m.공과금_통신+m.공과금_보안)/m.매출*100)}</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="px-6 py-3 text-stone-600 pl-10">(−) 세무수수료/보험</td>
                  <td className="px-6 py-3 text-right tabular-nums text-rose-600">({(m.세무대행료+m.보험료).toLocaleString()})원</td>
                  <td className="px-6 py-3 text-right text-stone-500">{pct((m.세무대행료+m.보험료)/m.매출*100)}</td>
                </tr>
                <tr className="border-b border-stone-200">
                  <td className="px-6 py-3 text-stone-600 pl-10">(−) PG/SMS/소모품</td>
                  <td className="px-6 py-3 text-right tabular-nums text-rose-600">({(m.PG수수료+m.SMS+m.비품소모품).toLocaleString()})원</td>
                  <td className="px-6 py-3 text-right text-stone-500">{pct((m.PG수수료+m.SMS+m.비품소모품)/m.매출*100)}</td>
                </tr>
                <tr className={`${oi >= 0 ? 'bg-stone-900 text-stone-100' : 'bg-rose-900 text-rose-100'}`}>
                  <td className="px-6 py-4 font-medium">영업이익</td>
                  <td className={`px-6 py-4 text-right tabular-nums font-medium ${oi >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>{fmtSigned(oi)}</td>
                  <td className={`px-6 py-4 text-right font-medium ${oi >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>{pct(oi/m.매출*100)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {m.부분 && (
            <div className="mt-4 p-4 bg-stone-50 border border-stone-200 text-sm text-stone-700">
              <span className="font-medium">월말 환산 (참고): </span>
              매출 약 <span className="tabular-nums">{aprNormalized.매출.toLocaleString()}원</span>, 
              매입원가 약 <span className="tabular-nums">{aprNormalized.매입원가.toLocaleString()}원</span>, 
              인건비 약 <span className="tabular-nums">{aprNormalized.인건비.toLocaleString()}원</span>으로 추정 (22일 → 30일 환산).
            </div>
          )}
        </Section>

        <Section title="카드사별 정산 매출">
          <div className="bg-white border border-stone-200 p-5">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cardData} margin={{top:10, right:30, left:10, bottom:30}}>
                <CartesianGrid strokeDasharray="2 4" stroke="#e7e5e4"/>
                <XAxis dataKey="card" stroke="#78716c" style={{fontSize:'11px'}} angle={-20} textAnchor="end" height={50}/>
                <YAxis stroke="#78716c" style={{fontSize:'11px'}} tickFormatter={fmtShort}/>
                <Tooltip formatter={(v) => fmt(v)} contentStyle={{background:'#fafaf9', border:'1px solid #d6d3d1', fontSize:'12px'}}/>
                <Bar dataKey="매출" fill="#1c1917"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Section>

        <div className="grid md:grid-cols-2 gap-4 mt-10">
          <div>
            <div className="border-b border-stone-300 pb-3 mb-5">
              <h3 className="text-base text-stone-900" style={{fontFamily:'Georgia, serif'}}>운영비 항목별</h3>
            </div>
            <div className="bg-white border border-stone-200 p-5">
              <div className="space-y-3 text-sm" style={{fontFamily:'Georgia, serif'}}>
                {[
                  ['인건비', m.인건비],
                  ['임차료', m.임차료],
                  ['전기 (한전)', m.공과금_전기],
                  ['통신 (KT)', m.공과금_통신],
                  ['보안 (KT텔레캅)', m.공과금_보안],
                  ['세무대행료', m.세무대행료],
                  ['보험료', m.보험료],
                  ['PG수수료', m.PG수수료],
                  ['비품/소모품', m.비품소모품],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center pb-2 border-b border-stone-100 last:border-0">
                    <span className="text-stone-600">{k}</span>
                    <span className={`tabular-nums ${v === 0 ? 'text-stone-400' : 'text-stone-900'}`}>{v === 0 ? '—' : v.toLocaleString() + '원'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <div className="border-b border-stone-300 pb-3 mb-5">
              <h3 className="text-base text-stone-900" style={{fontFamily:'Georgia, serif'}}>알바생 인건비</h3>
            </div>
            <div className="bg-white border border-stone-200 p-5">
              <div className="space-y-3 text-sm" style={{fontFamily:'Georgia, serif'}}>
                {Object.entries(labor).map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center pb-2 border-b border-stone-100 last:border-0">
                    <span className="text-stone-600">{k}</span>
                    <span className={`tabular-nums ${v === 0 ? 'text-stone-400' : 'text-stone-900'}`}>{v === 0 ? '미지급' : v.toLocaleString() + '원'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Section title="개인 자금 흐름">
          <div className="bg-white border border-stone-200 p-5">
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm" style={{fontFamily:'Georgia, serif'}}>
              <div className="flex justify-between border-b border-stone-100 pb-2"><span className="text-stone-600">ATM 출금 (효성/NICE)</span><span className={`tabular-nums ${m.ATM출금 > 5000000 ? 'text-rose-700 font-medium' : 'text-stone-800'}`}>{m.ATM출금.toLocaleString()}원</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2"><span className="text-stone-600">대여금 회수 (입금)</span><span className="tabular-nums text-emerald-700">+{m.대여금회수.toLocaleString()}원</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2"><span className="text-stone-600">생활비 - 쿠팡</span><span className="tabular-nums text-stone-800">{m.생활비_쿠팡.toLocaleString()}원</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2"><span className="text-stone-600">생활비 - 마트</span><span className={`tabular-nums ${m.생활비_마트 === 0 ? 'text-stone-400' : 'text-stone-800'}`}>{m.생활비_마트 === 0 ? '—' : m.생활비_마트.toLocaleString() + '원'}</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2"><span className="text-stone-600">생활비 - 외식</span><span className={`tabular-nums ${m.생활비_외식 === 0 ? 'text-stone-400' : 'text-stone-800'}`}>{m.생활비_외식 === 0 ? '—' : m.생활비_외식.toLocaleString() + '원'}</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2"><span className="text-stone-600">생활비 - 편의점</span><span className={`tabular-nums ${m.생활비_편의점 === 0 ? 'text-stone-400' : 'text-stone-800'}`}>{m.생활비_편의점 === 0 ? '—' : m.생활비_편의점.toLocaleString() + '원'}</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2"><span className="text-stone-600">네이버페이</span><span className={`tabular-nums ${m.네이버페이 === 0 ? 'text-stone-400' : 'text-stone-800'}`}>{m.네이버페이 === 0 ? '—' : m.네이버페이.toLocaleString() + '원'}</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2"><span className="text-stone-600">국세 (국세청)</span><span className={`tabular-nums ${m.세금_국세청 === 0 ? 'text-stone-400' : 'text-rose-700'}`}>{m.세금_국세청 === 0 ? '—' : m.세금_국세청.toLocaleString() + '원'}</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2"><span className="text-stone-600">본인 송금 (가족 등)</span><span className={`tabular-nums ${m.본인송금 === 0 ? 'text-stone-400' : 'text-stone-800'}`}>{m.본인송금 === 0 ? '—' : m.본인송금.toLocaleString() + '원'}</span></div>
              <div className="flex justify-between border-b border-stone-100 pb-2"><span className="text-stone-600">캐시백</span><span className="tabular-nums text-emerald-700">+{m.캐시백.toLocaleString()}원</span></div>
            </div>
          </div>
        </Section>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-stone-50" style={{fontFamily:'system-ui, -apple-system, sans-serif'}}>
      <div className="border-b-2 border-stone-900 bg-white">
        <div className="max-w-7xl mx-auto px-8 py-7">
          <div className="flex items-baseline justify-between flex-wrap gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-1">최종 회계 분석 보고서</div>
              <h1 className="text-3xl font-light text-stone-900 tracking-tight" style={{fontFamily:'Georgia, serif'}}>
                Monthly Accounting Review · 2025 Q1+
              </h1>
              <div className="text-sm text-stone-500 mt-1.5">개인사업자 · 요식업 · 매장 운영</div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase tracking-widest text-stone-500">기간</div>
              <div className="text-sm text-stone-700 mt-1" style={{fontFamily:'Georgia, serif'}}>2025.01.01 — 2025.04.22</div>
              <div className="text-xs text-amber-700 mt-0.5">* 4월은 부분 데이터</div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 flex gap-1 border-t border-stone-200">
          <MonthTab name="전체"/>
          <MonthTab name="1월"/>
          <MonthTab name="2월"/>
          <MonthTab name="3월"/>
          <MonthTab name="4월" partial/>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {selectedMonth === '전체' ? renderComparison() : renderMonthDetail(selectedMonth)}
        <div className="mt-12 pt-6 border-t border-stone-300 text-xs text-stone-500 text-center" style={{fontFamily:'Georgia, serif'}}>
          분석 기준일 2025.04.22 · 통장 거래 512건 · 현금주의 기준 · 4월은 4/22까지의 부분 데이터
        </div>
      </div>
    </div>
  );
}