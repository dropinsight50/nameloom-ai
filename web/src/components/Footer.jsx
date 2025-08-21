export default function Footer() {
	return (
		<footer className="py-12 border-t border-gray-200">
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center">
					<h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">Nameloom<span className="text-gradient-accent">.ai</span></h3>
					<p className="font-sans text-gray-600 mb-4">Creating emotionally intelligent brand names with AI</p>
					<p className="font-sans text-sm text-gray-500">© {new Date().getFullYear()} Nameloom.ai. All rights reserved.</p>
				</div>
			</div>
		</footer>
	)
}
