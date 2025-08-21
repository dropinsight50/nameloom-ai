import { useState } from 'react'
import { generateNames } from '../services/api.js'

const initialForm = {
	brandPurpose: '',
	targetAudience: '',
	brandTone: '',
	industry: '',
	nameStyle: '',
	domainPreference: '',
}

export default function NameGenerator({ onResults }) {
	const [form, setForm] = useState(initialForm)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	function updateField(e) {
		const { name, value } = e.target
		setForm(prev => ({ ...prev, [name]: value }))
	}

	async function onSubmit(e) {
		e.preventDefault()
		setError('')
		setLoading(true)
		try {
			const res = await generateNames(form)
			onResults(res)
		} catch (err) {
			setError(err?.message || 'Failed to generate names')
		} finally {
			setLoading(false)
		}
	}

	return (
		<section id="generator" className="py-12 relative">
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="glass-effect rounded-3xl p-8 md:p-12 hover-lift">
					<div className="text-center mb-8">
						<h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">Tell Us About Your Brand</h2>
						<p className="font-sans text-xl text-gray-600">The more we know, the better names we can create for you</p>
					</div>
					<form className="space-y-8" onSubmit={onSubmit}>
						<div className="grid md:grid-cols-2 gap-8">
							<div>
								<label className="block font-sans font-semibold text-gray-700 mb-3 text-lg">Brand Purpose</label>
								<textarea name="brandPurpose" className="form-input w-full px-6 py-4 rounded-2xl font-sans text-gray-700 placeholder-gray-400 resize-none" rows="4" placeholder="What problem does your business solve? What's your mission?" value={form.brandPurpose} onChange={updateField} />
							</div>
							<div>
								<label className="block font-sans font-semibold text-gray-700 mb-3 text-lg">Target Audience</label>
								<textarea name="targetAudience" className="form-input w-full px-6 py-4 rounded-2xl font-sans text-gray-700 placeholder-gray-400 resize-none" rows="4" placeholder="Who are your ideal customers? Age, interests, values?" value={form.targetAudience} onChange={updateField} />
							</div>
							<div>
								<label className="block font-sans font-semibold text-gray-700 mb-3 text-lg">Brand Tone</label>
								<select name="brandTone" className="form-input w-full px-6 py-4 rounded-2xl font-sans text-gray-700" value={form.brandTone} onChange={updateField}>
									<option value="">Select your brand personality</option>
									<option value="professional">Professional & Trustworthy</option>
									<option value="playful">Playful & Creative</option>
									<option value="modern">Modern & Innovative</option>
									<option value="luxury">Luxury & Premium</option>
									<option value="friendly">Friendly & Approachable</option>
									<option value="bold">Bold & Disruptive</option>
								</select>
							</div>
							<div>
								<label className="block font-sans font-semibold text-gray-700 mb-3 text-lg">Industry</label>
								<select name="industry" className="form-input w-full px-6 py-4 rounded-2xl font-sans text-gray-700" value={form.industry} onChange={updateField}>
									<option value="">Choose your industry</option>
									<option value="tech">Technology</option>
									<option value="healthcare">Healthcare</option>
									<option value="finance">Finance</option>
									<option value="retail">Retail</option>
									<option value="food">Food & Beverage</option>
									<option value="education">Education</option>
									<option value="consulting">Consulting</option>
									<option value="creative">Creative Services</option>
									<option value="other">Other</option>
								</select>
							</div>
							<div>
								<label className="block font-sans font-semibold text-gray-700 mb-3 text-lg">Name Style</label>
								<select name="nameStyle" className="form-input w-full px-6 py-4 rounded-2xl font-sans text-gray-700" value={form.nameStyle} onChange={updateField}>
									<option value="">Preferred name style</option>
									<option value="descriptive">Descriptive (explains what you do)</option>
									<option value="abstract">Abstract (unique coined words)</option>
									<option value="compound">Compound (combines two words)</option>
									<option value="acronym">Acronym (initials-based)</option>
									<option value="founder">Founder/Personal name</option>
									<option value="metaphor">Metaphorical</option>
								</select>
							</div>
							<div>
								<label className="block font-sans font-semibold text-gray-700 mb-3 text-lg">Domain Preference</label>
								<select name="domainPreference" className="form-input w-full px-6 py-4 rounded-2xl font-sans text-gray-700" value={form.domainPreference} onChange={updateField}>
									<option value="">Domain availability</option>
									<option value="com-required">.com domain required</option>
									<option value="com-preferred">.com preferred, alternatives OK</option>
									<option value="any">Any domain extension fine</option>
									<option value="no-domain">Don't check domains</option>
								</select>
							</div>
						</div>
						<div className="text-center pt-4">
							<button type="submit" disabled={loading} className="bg-gradient-to-r from-purple-500 to-pink-500 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold px-10 py-4 rounded-full text-lg transition-all duration-300">
								{loading ? 'Generating…' : 'Generate Perfect Names'}
							</button>
						</div>
						{error && (
							<p className="text-center text-sm text-red-600 mt-2">{error}</p>
						)}
					</form>
				</div>
			</div>
		</section>
	)
}
