export default function (score: number, sign = false) {
	return new Intl.NumberFormat("en-US", {
		minimumIntegerDigits: 8,
		maximumFractionDigits: 0,
		signDisplay: sign ? "always" : "never"
	})
		.format(score)
		.slice(score === 0 ? 1 : 0)
		.replaceAll(",", "'");
}
