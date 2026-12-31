<script lang="ts">
	import { resolve } from '$app/paths';
	import { address, contact, name, uri } from '#lib/store.js';
	import BubbleBackground from '#lib/components/ui/BubbleBackground.svelte';
	import SocialIcons from '#lib/components/ui/SocialIcons.svelte';
	import { page } from '$app/state';
	import Turnstile from '#lib/components/security/Turnstile.svelte';
	import { onDestroy } from 'svelte';
	import { CONTACT_LIMITS } from '#lib/util/contact.js';

	export let data;

	let turnstileToken: string = '';
	// Cloudflare Turnstile wird erst nach einem bewussten Klick geladen (Einwilligung).
	// Vorher geht keine Anfrage an Cloudflare.
	let spamCheckEnabled = false;
	let turnstileRef: Turnstile | null = null;

	const barrierParam = page.url.searchParams.get('barrier');
	let barrierChecked = barrierParam === 'true';

	let formEl: HTMLFormElement | null = null;

	let response: { error?: string } | undefined;
	let submitting = 0; // 0 idle, 1 sending, 2 sent, 3 error
	$: disabled = submitting === 1 || submitting === 2;
	$: messageMax = barrierChecked ? CONTACT_LIMITS.messageBarrier : CONTACT_LIMITS.message;
	let messageText: string = '';

	let formError: unknown = 'Keine Fehlermeldung vorhanden!';

	// Send form data
	let successTimer1: ReturnType<typeof setTimeout>;
	let successTimer2: ReturnType<typeof setTimeout>;

	onDestroy(() => {
		clearTimeout(successTimer1);
		clearTimeout(successTimer2);
	});

	async function submitForm(e: SubmitEvent) {
		e.preventDefault();

		try {
			submitting = 1;

			const form = e.currentTarget as HTMLFormElement;
			const formData = new FormData(form);

			const privacy = formData.get('privacy');
			const barrier = formData.get('barrier') ? 'true' : 'false';
			const senderName = formData.get('name');
			const pronouns = formData.get('pronouns');
			const email = formData.get('email');
			const message = formData.get('message');

			if (privacy !== 'true') throw new Error('Privacy not accepted');
			if (!turnstileToken) throw new Error('Bitte Spam-Schutz abschließen.');

			const payload = {
				privacy,
				barrier,
				name: senderName,
				pronouns,
				email,
				message,
				turnstileToken
			};

			const contactRes = await fetch('/contact/send', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload)
			});

			if (!contactRes.ok) throw new Error('Error when sending the message');

			response = await contactRes.json();
			formEl?.reset();
			messageText = '';
			barrierChecked = barrierParam === 'true';
			successTimer1 = setTimeout(() => (submitting = 2), 500);

			successTimer2 = setTimeout(() => {
				submitting = 0;
			}, 8000);
			turnstileRef?.reset();
			turnstileToken = '';
		} catch (error) {
			console.error('Error when sending the message:', error);
			formError = error;
			submitting = 3;
			response = { error: (error as { message?: string } | null)?.message ?? String(error) };
			turnstileRef?.reset();
			turnstileToken = '';
		}
	}
</script>

<svelte:head>
	<meta name="robots" content="index,follow" />
	<link rel="canonical" href={uri.url.href} />
</svelte:head>

<section>
	<div
		class="relative overflow-hidden rounded-fib-21 border border-zinc-200/70 bg-tanne dark:border-zinc-800/70"
	>
		<BubbleBackground ground="tanne" drift />

		<div class="relative p-fib-21 pb-fib-89 sm:p-fib-34">
			<div class="eyebrow-on-image">
				<span class="eyebrow-dot"></span>
				<span>Kontakt</span>

				{#if barrierChecked}
					<span
						class="ml-fib-8 rounded-full px-fib-8 py-fib-2 text-fib-13 bg-accent/20 text-white border border-white/15"
					>
						Barriere melden
					</span>
				{/if}
			</div>

			<div class="mt-fib-21 grid gap-fib-21 lg:grid-cols-12 lg:items-end">
				<div class="lg:col-span-8">
					<h1 class="page-title text-white">Schreib mir — kurz oder ausführlich.</h1>

					<p class="mt-fib-13 max-w-2xl leading-relaxed text-white/85">
						Ob Termin, Feedback oder ein Hinweis (auch zu Barrieren): Ich lese alles und melde mich
						zurück. Wenn es dringend ist, pack „DRINGEND“ in den Text.
					</p>

					<p class="mt-fib-21 text-fib-16 text-white/75">
						Felder mit <span class="font-semibold">*</span> sind erforderlich. Maximal {messageMax} Zeichen.
					</p>
				</div>

				<div class="lg:col-span-4">
					<div class="flex flex-col gap-fib-13 lg:items-end">
						<div class="w-fit">
							<SocialIcons onTanne />
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- CONTENT GRID -->
	<div class="mt-fib-21 grid gap-fib-21 lg:grid-cols-12">
		<!-- FORM -->
		<div class="lg:col-span-8">
			<div
				class="rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70 p-fib-21 sm:p-fib-34"
			>
				<h2 class="section-title">Kontaktformular</h2>

				<p class="mt-fib-8 text-fib-16 text-zinc-600 dark:text-zinc-400">
					Ich antworte in der Regel zeitnah — je klarer dein Anliegen, desto schneller geht’s.
				</p>

				<form class="mt-fib-21 space-y-fib-21" bind:this={formEl} on:submit={submitForm}>
					<div class="grid gap-fib-21 sm:grid-cols-2">
						<div class="space-y-fib-8">
							<label class="text-fib-16 font-medium text-zinc-800 dark:text-zinc-200" for="name">
								Name *
							</label>
							<input
								type="text"
								name="name"
								id="name"
								maxlength={CONTACT_LIMITS.name}
								required
								{disabled}
								placeholder="Dein Name"
								class="w-full rounded-fib-13 border border-zinc-200/70 dark:border-zinc-800/70
								bg-white dark:bg-zinc-950 px-fib-21 py-fib-13 text-fib-16
								text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500
								focus:outline-none focus:ring-2 ring-accent/40"
							/>
						</div>

						<div class="space-y-fib-8">
							<label
								class="text-fib-16 font-medium text-zinc-800 dark:text-zinc-200"
								for="pronouns"
							>
								Pronomen
							</label>
							<input
								type="text"
								name="pronouns"
								id="pronouns"
								maxlength={CONTACT_LIMITS.pronouns}
								{disabled}
								placeholder="z. B. sie/ihr, they/them …"
								class="w-full rounded-fib-13 border border-zinc-200/70 dark:border-zinc-800/70
								bg-white dark:bg-zinc-950 px-fib-21 py-fib-13 text-fib-16
								text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500
								focus:outline-none focus:ring-2 ring-accent/40"
							/>
						</div>
					</div>

					<div class="space-y-fib-8">
						<label class="text-fib-16 font-medium text-zinc-800 dark:text-zinc-200" for="email">
							E-Mail *
						</label>
						<input
							type="email"
							name="email"
							id="email"
							maxlength={CONTACT_LIMITS.email}
							required
							{disabled}
							placeholder="name@domain.de"
							class="w-full rounded-fib-13 border border-zinc-200/70 dark:border-zinc-800/70
							bg-white dark:bg-zinc-950 px-fib-21 py-fib-13 text-fib-16
							text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500
							focus:outline-none focus:ring-2 ring-accent/40"
						/>
					</div>

					<div class="space-y-fib-8">
						<label class="text-fib-16 font-medium text-zinc-800 dark:text-zinc-200" for="message">
							Deine Nachricht *
						</label>
						<textarea
							name="message"
							id="message"
							required
							rows="6"
							maxlength={messageMax}
							bind:value={messageText}
							{disabled}
							placeholder={barrierChecked
								? 'Beschreibe kurz die Barriere (Ort/Seite, was genau passiert, ggf. Gerät/Browser)…'
								: 'Schreib mir ein paar Zeilen…'}
							class="w-full rounded-fib-13 border border-zinc-200/70 dark:border-zinc-800/70
							bg-white dark:bg-zinc-950 px-fib-21 py-fib-13 text-fib-16
							text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500
							focus:outline-none focus:ring-2 ring-accent/40"></textarea>
						<div class="flex justify-between text-fib-13 text-zinc-600 dark:text-zinc-400">
							<span
								class:text-amber-600={messageText.length >= messageMax * 0.9 &&
									messageText.length < messageMax}
								class:text-red-600={messageText.length >= messageMax}
								class="transition-colors"
							>
								{messageText.length}/{messageMax} Zeichen
							</span>

							<span class="font-semibold">* Pflichtfeld</span>
						</div>
					</div>

					<div class="space-y-fib-13 pt-fib-5">
						<label class="tap-y flex items-center gap-fib-13 select-none">
							<input
								type="checkbox"
								name="barrier"
								id="barrier"
								value="true"
								bind:checked={barrierChecked}
								{disabled}
								class="h-fib-21 w-fib-21 shrink-0 rounded-fib-8 border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 accent-accent focus:outline-none focus:ring-2 ring-accent/40"
							/>
							<span class="text-fib-16 text-zinc-800 dark:text-zinc-200">
								Ich möchte eine Barriere melden.
							</span>
						</label>

						<label class="tap-y flex items-center gap-fib-13 select-none">
							<input
								type="checkbox"
								name="privacy"
								id="privacy"
								value="true"
								required
								{disabled}
								class="h-fib-21 w-fib-21 shrink-0 rounded-fib-8 border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 accent-accent focus:outline-none focus:ring-2 ring-accent/40"
							/>
							<span class="text-fib-16 text-zinc-800 dark:text-zinc-200">
								Ich bin mit der
								<a class="link" href={resolve('/legal/privacy')} target="_blank">
									Datenschutzerklärung
								</a>
								einverstanden.
							</span>
						</label>
					</div>

					<div class="pt-fib-21">
						<div class="grid gap-fib-13 sm:gap-fib-21 sm:grid-cols-[minmax(0,1fr)_auto]">
							<!-- Row 1: Label + Status (span both columns on desktop) -->
							<div class="flex items-center justify-between sm:col-span-2">
								<div
									id="turnstile-label"
									class="text-fib-16 font-medium text-zinc-800 dark:text-zinc-200"
								>
									Kurze Sicherheitsbestätigung <span class="font-semibold">*</span>
								</div>

								{#if turnstileToken}
									<span
										class="inline-flex items-center gap-fib-8 rounded-full px-fib-8 py-fib-5 text-fib-13 bg-accent/10 text-accent border border-accent/20"
									>
										<span class="h-fib-5 w-fib-5 rounded-full bg-accent"></span>
										Bestätigt
									</span>
								{/if}
							</div>

							<!-- Row 2: Widget left, Button right (aligned nicely) -->
							<div class="space-y-fib-8">
								{#if spamCheckEnabled}
									<Turnstile
										bind:this={turnstileRef}
										siteKey={data.turnstileSiteKey}
										theme="auto"
										compact
										on:token={(e) => (turnstileToken = e.detail)}
										ariaLabel="turnstile-label"
									/>

									{#if !turnstileToken}
										<p id="turnstile-help" class="text-fib-13 text-zinc-600 dark:text-zinc-400">
											Zum Schutz vor automatisierten Nachrichten. Kein Captcha-Rätsel – nur ein
											kurzer Check.
										</p>
									{/if}
								{:else}
									<div
										class="space-y-fib-13 rounded-fib-13 border border-zinc-200/70 bg-zinc-50 p-fib-21 dark:border-zinc-800/70 dark:bg-zinc-900/40"
									>
										<p id="turnstile-help" class="text-fib-16 text-zinc-800 dark:text-zinc-200">
											Zum Schutz vor Spam nutze ich den Dienst Cloudflare Turnstile. Er wird erst
											geladen, wenn du hier klickst. Dabei werden technische Daten wie deine
											IP-Adresse an Cloudflare in den USA übermittelt. Mehr dazu steht in der
											<a class="link" href={resolve('/legal/privacy#spam-schutz')} target="_blank">
												Datenschutzerklärung
											</a>.
										</p>
										<button
											type="button"
											class="btn btn-secondary btn-lg w-full sm:w-auto"
											aria-describedby="turnstile-help"
											on:click={() => (spamCheckEnabled = true)}
										>
											Sicherheitsbestätigung laden
										</button>
										<p class="text-fib-13 text-zinc-600 dark:text-zinc-400">
											Das möchtest du nicht? Dann schreib mir direkt per E-Mail an
											<a class="link break-all" href="mailto:{contact.mail}">{contact.mail}</a>.
										</p>
									</div>
								{/if}
							</div>

							<div class="sm:self-stretch">
								{#if submitting === 0}
									<button
										type="submit"
										disabled={!turnstileToken}
										class="btn btn-primary btn-lg w-full sm:w-auto sm:min-w-40 sm:h-full"
									>
										Senden
									</button>
								{:else if submitting === 1}
									<button
										type="button"
										disabled
										class="btn btn-lg w-full sm:w-auto sm:min-w-40 sm:h-full bg-accent/20 text-accent ring-1 ring-inset ring-accent/30 cursor-not-allowed hover:scale-100"
									>
										<span
											class="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin mr-fib-13"
										></span>
										Wird gesendet…
									</button>
								{:else if submitting === 2}
									<div
										class="inline-flex w-full sm:w-auto sm:min-w-40 items-center justify-center rounded-fib-13 border border-accent/30 bg-accent/10 p-fib-21 text-fib-16 text-accent sm:h-full"
									>
										💚 Versendet
									</div>
								{:else}
									<!-- Error-State darf ruhig "auto" sein, sonst wird's zu hoch -->
									<div class="w-full sm:w-fib-233">
										<div
											class="rounded-fib-13 border border-red-200/70 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30 p-fib-21 text-fib-16 text-red-700 dark:text-red-300"
										>
											<div class="font-semibold">Fehler!</div>
											<div>Nachricht konnte nicht versendet werden.</div>
											<pre
												class="mt-fib-8 text-fib-13 whitespace-pre-wrap opacity-90">{response?.error ??
													formError}</pre>
										</div>

										<div class="mt-fib-13 flex flex-wrap gap-fib-13">
											<button
												type="button"
												disabled={!turnstileToken}
												class="btn btn-primary btn-lg w-full sm:w-auto"
												on:click={() => formEl?.requestSubmit()}
											>
												Erneut senden
											</button>

											<button
												type="button"
												class="inline-flex w-full sm:w-auto items-center justify-center px-fib-21 py-fib-13 rounded-fib-13 text-fib-16 font-medium border border-zinc-200/70 dark:border-zinc-800/70 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition"
												on:click={() => (submitting = 0)}
											>
												Zurück
											</button>
										</div>
									</div>
								{/if}
							</div>
						</div>
					</div>
				</form>
			</div>
		</div>

		<!-- SIDEBAR -->
		<aside class="lg:col-span-4">
			<div class="lg:sticky lg:top-fib-89 space-y-fib-21">
				{#if barrierChecked}
					<div class="rounded-fib-21 border border-accent/30 bg-accent/10 p-fib-21">
						<h3 class="box-title text-accent">Barriere melden</h3>
						<p class="mt-fib-8 text-fib-16 text-zinc-700 dark:text-zinc-300 leading-relaxed">
							Wenn du magst, nenne kurz Seite/Ort, was genau nicht funktioniert und welches
							Gerät/Browser du nutzt.
						</p>
					</div>
				{/if}
				<div class="rounded-fib-21 border border-zinc-200/70 dark:border-zinc-800/70 p-fib-21">
					<h3 class="box-title">Kontaktwege</h3>

					<div class="mt-fib-21 space-y-fib-13">
						<div
							class="rounded-fib-13 p-fib-21 bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200/70 dark:border-zinc-800/70"
						>
							<div class="text-fib-16 font-medium text-zinc-900 dark:text-zinc-100">E-Mail</div>
							<a
								class="link tap-y mt-fib-5 flex items-center break-all text-fib-16"
								href="mailto:{contact.mail}"
							>
								{contact.mail}
							</a>
						</div>

						<div
							class="rounded-fib-13 p-fib-21 bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200/70 dark:border-zinc-800/70"
						>
							<div class="text-fib-16 font-medium text-zinc-900 dark:text-zinc-100">Fax</div>
							<span class="mt-fib-5 text-fib-16 text-zinc-700 dark:text-zinc-300 leading-relaxed">
								{contact.fax}
							</span>
						</div>

						<div
							class="rounded-fib-13 p-fib-21 bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200/70 dark:border-zinc-800/70"
						>
							<div class="text-fib-16 font-medium text-zinc-900 dark:text-zinc-100">
								Soziale Medien
							</div>
							<div class="mt-fib-8 w-fit">
								<SocialIcons />
							</div>
						</div>

						<div
							class="rounded-fib-13 p-fib-21 bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200/70 dark:border-zinc-800/70"
						>
							<div class="text-fib-16 font-medium text-zinc-900 dark:text-zinc-100">Post</div>
							<div class="mt-fib-5 text-fib-16 text-zinc-700 dark:text-zinc-300 leading-relaxed">
								{name}<br />
								{address.street}<br />
								{address.zipcode}
								{address.city}<br />
								{address.country}
							</div>
						</div>

						<div class="rounded-fib-13 border border-accent/30 bg-accent/10 p-fib-21">
							<div class="text-fib-16 font-medium text-accent">Tipp</div>
							<p class="mt-fib-5 text-fib-16 text-zinc-700 dark:text-zinc-300 leading-relaxed">
								Wenn es dringend ist, schreib „DRINGEND“ in die Nachricht.
							</p>
						</div>
					</div>
				</div>
			</div>
		</aside>
	</div>
</section>
