<script lang="ts">
	import { Container } from '$lib';
	import { company } from '$lib/data/company';
</script>

<svelte:head>
	<title>Datenschutzerklärung - Irregular Instruments</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="py-20 md:py-32">
	<Container size="md">
		<h1 class="heading-1 mb-12">Datenschutzerklärung</h1>

		<div class="prose-custom max-w-2xl space-y-10">
			<div>
				<h2 class="heading-4 mb-3">1. Verantwortlicher</h2>
				<p class="text-body">
					Verantwortlich für die Datenverarbeitung auf dieser Website ist:
				</p>
				<p class="text-body mt-3">
					{company.legalName}<br />
					{company.address.street}<br />
					{company.address.postalCode} {company.address.city}<br />
					{company.address.country}<br />
					E-Mail: <a href="mailto:{company.email}" class="hover:text-[var(--color-accent)]">
						{company.email}
					</a>
				</p>
			</div>

			<div>
				<h2 class="heading-4 mb-3">2. Hosting</h2>
				<p class="text-body">
					Diese Website wird bei Vercel Inc. gehostet. Beim Aufruf der Website erhebt Vercel
					automatisch technische Zugriffsdaten (sogenannte Server-Logfiles), etwa IP-Adresse,
					Datum und Uhrzeit des Zugriffs, aufgerufene Seite, Browsertyp und Referrer-URL. Diese
					Daten dienen ausschließlich dem technischen Betrieb und der Sicherheit der Website und
					werden nicht mit anderen Datenquellen zusammengeführt.
				</p>
			</div>

			<div>
				<h2 class="heading-4 mb-3">3. Kontaktformular</h2>
				<p class="text-body">
					Das Kontaktformular auf dieser Website verarbeitet keine Daten über einen eigenen
					Server. Beim Absenden öffnet Ihr Browser stattdessen Ihr lokal eingerichtetes
					E-Mail-Programm mit einer vorausgefüllten Nachricht an {company.email}. Die eingegebenen
					Daten (Name, E-Mail-Adresse, Nachricht) werden erst übertragen, wenn Sie diese E-Mail in
					Ihrem eigenen E-Mail-Programm tatsächlich versenden — dann gelten die
					Datenschutzbestimmungen Ihres E-Mail-Anbieters. Diese Website selbst speichert oder
					empfängt keine der eingegebenen Formulardaten.
				</p>
			</div>

			<div>
				<h2 class="heading-4 mb-3">4. Cookies und Analyse-Tools</h2>
				<p class="text-body">
					Diese Website verwendet keine Cookies und keine Analyse- oder Tracking-Tools (z. B.
					Google Analytics, Matomo o. Ä.).
				</p>
			</div>

			<div>
				<h2 class="heading-4 mb-3">5. SSL-/TLS-Verschlüsselung</h2>
				<p class="text-body">
					Diese Website nutzt aus Sicherheitsgründen eine SSL-/TLS-Verschlüsselung. Eine
					verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von
					"http://" auf "https://" wechselt.
				</p>
			</div>

			<div>
				<h2 class="heading-4 mb-3">6. Ihre Rechte</h2>
				<p class="text-body">Sie haben jederzeit das Recht auf:</p>
				<ul class="text-body mt-3 list-disc space-y-1 pl-6">
					<li>Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten (Art. 15 DSGVO)</li>
					<li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
					<li>Löschung Ihrer bei uns gespeicherten Daten (Art. 17 DSGVO)</li>
					<li>Einschränkung der Datenverarbeitung (Art. 18 DSGVO)</li>
					<li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
					<li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
					<li>
						Beschwerde bei einer Datenschutz-Aufsichtsbehörde, z. B. der Landesbeauftragten für
						Datenschutz und Informationsfreiheit Nordrhein-Westfalen
					</li>
				</ul>
				<p class="text-body mt-3">
					Wenden Sie sich hierfür an <a
						href="mailto:{company.email}"
						class="hover:text-[var(--color-accent)]">{company.email}</a
					>.
				</p>
			</div>
		</div>
	</Container>
</section>
