<!-- A wrapped dialog with a nice close button. -->

<script lang="ts">
	import type { HTMLDialogAttributes } from "svelte/elements";
	let { children, ...rest }: HTMLDialogAttributes = $props();
	let element: HTMLDialogElement;

	const close = () => {
		element.close();
	};

	const showModal = () => {
		element.scroll(0, 0);
		element.showModal();
	};

	export { close, showModal };
</script>

<dialog bind:this={element} {...rest}>
	{@render children?.()}

	<footer>
		<button onclick={() => close()}>Close</button>
	</footer>
</dialog>

<style>
	/* Dialog animation */

	dialog {
		transition: opacity 0.25s;
		width: 75ch;
		max-width: 96vw;
		min-height: 18em;
		padding: 0 2em;

		background: var(--bg-0);
		color: var(--fg-1);
	}

	dialog[open] {
		animation: open 0.25s forwards;
	}

	dialog[open]::backdrop {
		background: #0006;
		animation: open-backdrop 0.25s forwards;
	}

	@keyframes open {
		from {
			opacity: 0;
			transform: scale(1.1);
		}

		to {
			opacity: 1;
			transform: none;
		}
	}

	@keyframes open-backdrop {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes slide-up {
		from {
			opacity: 0.5;
			transform: translateY(100%);
		}

		to {
			opacity: 1;
			transform: translateY(1px);
		}
	}

	footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		position: sticky;
		overflow: visible clip;
		width: 100%;
		top: 18em;
		bottom: 0;
		margin: 1.5em 0 0 0;
	}

	footer > button {
		flex-grow: 1;
		padding: 1ch;
		margin: 0 1em;
		border: none;
		clip-path: polygon(1em 0, calc(100% - 1em) 0, 100% 100%, 0 100%);
	}

	dialog[open] > footer > button {
		animation: slide-up 0.33s forwards;
	}

	footer::before {
		content: "";
		height: 1.5em;
		position: absolute;
		left: -2em;
		right: -2em;
		bottom: 0;
		background: linear-gradient(
			-45deg,
			#0000 10%,
			var(--fg-3) 10%,
			var(--fg-3) 20%,
			#0000 20%,
			#0000 30%,
			var(--fg-3) 30%,
			var(--fg-3) 40%,
			#0000 40%,
			#0000 50%,
			var(--fg-3) 50%,
			var(--fg-3) 60%,
			#0000 60%,
			#0000 70%,
			var(--fg-3) 70%,
			var(--fg-3) 80%,
			#0000 80%,
			#0000 90%,
			var(--fg-3) 90%
		);
		background-size: 1em;
		opacity: 0.33;

		/* Prevents flash of clipped overflow in Safari. I do not understand this. */
		transition: none;
		-webkit-transform: translate3d(0, 0, 0);
		transform: translate3d(0, 0, 0);
	}
</style>
