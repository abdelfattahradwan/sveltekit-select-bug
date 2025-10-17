<script lang="ts">
	import { getFormDefaults, testForm } from '$lib/test.remote';

	const formDefaults = $derived(await getFormDefaults());
</script>

<h1>Test</h1>

<main>
	<form {...testForm}>
		<label for="favourite-colour-selector">Favourite Colour</label>
		<select
			id="favourite-colour-selector"
			{...testForm.fields.colour.as('select')}
			value={formDefaults.colour}
		>
			<option value="red">Red</option>
			<option value="green">Green</option>
			<option value="blue">Blue</option>
		</select>
		<label for="opacity-input">Opacity</label>
		<input
			id="opacity-input"
			{...testForm.fields.opacity.as('number')}
			defaultValue={formDefaults.opacity}
			value={formDefaults.opacity}
		/>
		<p>Your favourite colour is {testForm.fields.colour.value() ?? 'N/A'}</p>
		<p>Your chosen opacity is {testForm.fields.opacity.value() ?? 'N/A'}</p>
		<button type="submit">Submit</button>
	</form>
</main>
