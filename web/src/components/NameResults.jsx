export default function NameResults({ results }) {
	if (!results || results.length === 0) return null
	return (
		<div className="grid md:grid-cols-3 gap-6">
			{results.map((item, idx) => {
				const name = typeof item === 'string' ? item : item?.name || ''
				const domain = typeof item === 'object' ? item?.domain : ''
				const score = typeof item === 'object' ? item?.score : undefined
				return (
					<div key={idx} className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover-lift">
						<h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">{name}</h3>
						{domain && <p className="text-sm text-gray-600 mb-2">Domain: {domain}</p>}
						{typeof score === 'number' && (
							<div className="h-2 w-full bg-gray-100 rounded">
								<div className="h-2 bg-gradient-to-r from-pink-500 to-orange-400 rounded" style={{ width: `${Math.round(score * 100)}%` }} />
							</div>
						)}
						<div className="mt-4 flex gap-2">
							<button className="px-3 py-2 text-sm rounded-full bg-gray-50 border hover:border-gray-300" onClick={() => navigator.clipboard.writeText(name)}>Copy</button>
							{domain && (
								<a className="px-3 py-2 text-sm rounded-full bg-gray-50 border hover:border-gray-300" href={`https://www.namecheap.com/domains/registration/results/?domain=${encodeURIComponent(domain)}`} target="_blank" rel="noreferrer">Check Domain</a>
							)}
						</div>
					</div>
				)
			})}
		</div>
	)
}
