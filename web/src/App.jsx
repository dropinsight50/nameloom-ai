import { useState } from 'react'
import Header from './components/Header.jsx'
import NameGenerator from './components/NameGenerator.jsx'
import NameResults from './components/NameResults.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
	const [results, setResults] = useState([])
	return (
		<div className="font-sans bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 min-h-screen">
			<section className="relative overflow-hidden">
				<div className="absolute inset-0 gradient-warm opacity-10" />
				<div className="absolute top-20 left-10 w-20 h-20 bg-pink-200 rounded-full opacity-60 animate-pulse-slow" />
				<div className="absolute top-40 right-20 w-16 h-16 bg-orange-200 rounded-full opacity-40 animate-bounce" />
				<div className="absolute bottom-20 left-1/4 w-12 h-12 bg-yellow-200 rounded-full opacity-50 animate-float" />
				<div className="absolute top-1/3 right-1/4 w-8 h-8 bg-purple-200 rounded-full opacity-30 animate-float-delayed" />
				<Header />
				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
					<div className="text-center">
						<h1 className="font-serif text-5xl md:text-7xl font-bold text-gray-900 mb-6">
							Nameloom<span className="text-gradient-accent">.ai</span>
						</h1>
						<p className="font-sans text-xl md:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto leading-relaxed">
							Create emotionally intelligent, brandable business names with AI
						</p>
					</div>
				</div>
			</section>

			<NameGenerator onResults={setResults} />

			<section className="py-10 relative">
				<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
					<NameResults results={results} />
				</div>
			</section>

			<Footer />
		</div>
	)
}
