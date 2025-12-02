import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

const Home = () => {
  const features = [
    {
      title: 'Live Market Dashboard',
      description: 'Real-time stock price visualizations with interactive candlestick and line charts',
      icon: '📈',
      link: '/dashboard',
    },
    {
      title: 'Economic Story',
      description: 'Narrative-driven data visualization exploring economic trends through scrollytelling',
      icon: '📊',
      link: '/story',
    },
    {
      title: 'Portfolio Explorer',
      description: 'Interactive tool to analyze investment portfolios with multiple visualization types',
      icon: '💼',
      link: '/explorer',
    },
    {
      title: 'Visualization Gallery',
      description: 'Showcase of diverse D3.js techniques and chart types',
      icon: '🎨',
      link: '/gallery',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 py-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzFhMjAzMyIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Financial Data{' '}
              <span className="text-gradient">Visualization</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              A production-ready portfolio showcasing advanced D3.js techniques,
              interactive visualizations, and data storytelling with financial and economic data.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/dashboard">
                <Button size="lg">Explore Dashboard</Button>
              </Link>
              <Link to="/gallery">
                <Button variant="secondary" size="lg">View Gallery</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Featured Visualizations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {features.map((feature) => (
              <Link
                key={feature.link}
                to={feature.link}
                className="card hover:border-primary-600 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-900/20"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
                <div className="mt-4 text-primary-400 font-medium flex items-center">
                  Explore
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Built With</h2>
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {[
              'React 18',
              'TypeScript',
              'D3.js v7',
              'TailwindCSS',
              'Vite',
              'React Router',
            ].map((tech) => (
              <div
                key={tech}
                className="px-6 py-3 bg-slate-800 rounded-full text-sm font-medium border border-slate-700"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-t from-slate-900 to-slate-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Explore?</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Dive into interactive financial data visualizations and discover insights
            through advanced D3.js techniques and modern web technologies.
          </p>
          <Link to="/dashboard">
            <Button size="lg">Get Started</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
