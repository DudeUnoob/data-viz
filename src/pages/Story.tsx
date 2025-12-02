import { useMemo } from 'react'
import { LineChart } from '@/components/charts/LineChart'
import { BarChart } from '@/components/charts/BarChart'
import { useScrollTrigger } from '@/hooks/useScrollTrigger'
import {
  generateGDPStory,
  generateInflationStory,
  generateUnemploymentStory,
} from '@/data/economicDataGenerator'
import { formatLargeCurrency } from '@/utils/formatters'
import clsx from 'clsx'

const Story = () => {
  const gdpData = useMemo(() => generateGDPStory(), [])
  const inflationData = useMemo(() => generateInflationStory(), [])
  const unemploymentData = useMemo(() => generateUnemploymentStory(), [])

  const { ref: section1Ref, isVisible: section1Visible } = useScrollTrigger({ triggerOnce: true })
  const { ref: section2Ref, isVisible: section2Visible } = useScrollTrigger({ triggerOnce: true })
  const { ref: section3Ref, isVisible: section3Visible } = useScrollTrigger({ triggerOnce: true })
  const { ref: section4Ref, isVisible: section4Visible } = useScrollTrigger({ triggerOnce: true })

  const recessionYears = [
    { label: '1980-1982', value: 10.8, color: '#ef4444' },
    { label: '1990-1991', value: 6.8, color: '#f59e0b' },
    { label: '2008-2009', value: 10.0, color: '#ef4444' },
    { label: '2020', value: 14.7, color: '#dc2626' },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              The Economic Journey
            </h1>
            <p className="text-xl text-slate-300">
              A visual story of the US economy over the past decades,
              exploring growth, challenges, and resilience through data.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Section 1: GDP Growth */}
      <section ref={section1Ref} className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div
            className={clsx(
              'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto',
              'transition-all duration-1000',
              section1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            )}
          >
            <div>
              <h2 className="text-4xl font-bold mb-6">The Growth Story</h2>
              <p className="text-lg text-slate-300 mb-4">
                Since 1980, the US GDP has grown from $2.86 trillion to over $27 trillion,
                representing nearly a 10x increase in economic output.
              </p>
              <p className="text-lg text-slate-300 mb-4">
                This remarkable growth reflects technological innovation, productivity gains,
                and the expansion of the service economy.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-4 bg-slate-800 rounded-lg">
                  <div className="text-sm text-slate-400 mb-1">1980</div>
                  <div className="text-2xl font-bold text-primary-400">$2.86T</div>
                </div>
                <div className="p-4 bg-slate-800 rounded-lg">
                  <div className="text-sm text-slate-400 mb-1">2024</div>
                  <div className="text-2xl font-bold text-success">$27.0T</div>
                </div>
              </div>
            </div>
            <div className="card">
              <LineChart
                data={gdpData}
                height={400}
                color="#10b981"
                showArea
                yAxisFormat={formatLargeCurrency}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Inflation Battles */}
      <section ref={section2Ref} className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div
            className={clsx(
              'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto',
              'transition-all duration-1000',
              section2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            )}
          >
            <div className="card order-2 lg:order-1">
              <LineChart
                data={inflationData}
                height={400}
                color="#f59e0b"
                showArea
                yAxisFormat={(v) => `${v.toFixed(1)}%`}
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold mb-6">Taming the Beast</h2>
              <p className="text-lg text-slate-300 mb-4">
                The 1970s saw rampant inflation reaching double digits, prompting aggressive
                monetary policy interventions by the Federal Reserve.
              </p>
              <p className="text-lg text-slate-300 mb-4">
                From the 1990s to 2020, inflation remained remarkably stable around the Fed's
                2% target. The recent surge in 2021-2023 brought renewed attention to price stability.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="p-4 bg-slate-800 rounded-lg">
                  <div className="text-xs text-slate-400 mb-1">1970s Peak</div>
                  <div className="text-xl font-bold text-danger">~13%</div>
                </div>
                <div className="p-4 bg-slate-800 rounded-lg">
                  <div className="text-xs text-slate-400 mb-1">1990-2020</div>
                  <div className="text-xl font-bold text-success">~2%</div>
                </div>
                <div className="p-4 bg-slate-800 rounded-lg">
                  <div className="text-xs text-slate-400 mb-1">2022 Peak</div>
                  <div className="text-xl font-bold text-warning">~8%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Unemployment Cycles */}
      <section ref={section3Ref} className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div
            className={clsx(
              'max-w-6xl mx-auto',
              'transition-all duration-1000',
              section3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            )}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-6">The Human Cost of Recessions</h2>
              <p className="text-lg text-slate-300 max-w-3xl mx-auto">
                Unemployment rates tell the story of economic downturns and recoveries,
                each peak representing millions of Americans searching for work.
              </p>
            </div>
            <div className="card mb-8">
              <LineChart
                data={unemploymentData}
                height={400}
                color="#ef4444"
                showArea
                yAxisFormat={(v) => `${v.toFixed(1)}%`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Recession Comparison */}
      <section ref={section4Ref} className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div
            className={clsx(
              'max-w-4xl mx-auto',
              'transition-all duration-1000',
              section4Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            )}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-6">Peak Unemployment by Crisis</h2>
              <p className="text-lg text-slate-300">
                Comparing the severity of major economic downturns through their impact on employment.
              </p>
            </div>
            <div className="card">
              <BarChart
                data={recessionYears}
                height={400}
                valueFormat={(v) => `${v.toFixed(1)}%`}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="p-6 bg-slate-800 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">📉 2008 Financial Crisis</h3>
                <p className="text-slate-300">
                  Triggered by the housing market collapse, led to the Great Recession
                  with unemployment reaching 10%.
                </p>
              </div>
              <div className="p-6 bg-slate-800 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">🦠 2020 Pandemic</h3>
                <p className="text-slate-300">
                  COVID-19 caused the sharpest spike in unemployment history (14.7%),
                  but recovery was faster than previous recessions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-20 bg-gradient-to-t from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">The Journey Continues</h2>
            <p className="text-lg text-slate-300 mb-8">
              Economic data tells us where we've been, but the future remains unwritten.
              Through visualization, we can better understand these patterns and prepare
              for the challenges ahead.
            </p>
            <div className="flex justify-center space-x-4">
              <a href="/dashboard" className="btn btn-primary">
                Explore Live Data
              </a>
              <a href="/explorer" className="btn btn-secondary">
                Analyze Portfolios
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Story
