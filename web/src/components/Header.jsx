export default function Header() {
	return (
		<nav className="relative z-10 flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
			<div className="font-serif text-2xl font-bold text-gray-900">Nameloom<span className="text-gradient-accent">.ai</span></div>
			<div className="flex items-center space-x-4">
				<div className="relative">
					<button className="flex items-center space-x-3 bg-white rounded-full px-4 py-2 shadow-lg border border-gray-100 transition-all duration-300">
						<div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
						<div className="hidden md:block text-left">
							<p className="font-semibold text-gray-900 text-sm">Guest</p>
							<p className="text-xs text-gray-500">guest@nameloom.ai</p>
						</div>
					</button>
				</div>
			</div>
		</nav>
	)
}
