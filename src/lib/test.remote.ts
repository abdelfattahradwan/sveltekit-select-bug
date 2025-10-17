import { form, query } from '$app/server';
import { type } from 'arktype';

export const getFormDefaults = query(() => ({
	colour: 'green',
	opacity: 0.5
}));

const TestFormSchema = type({
	colour: '"red" | "green" | "blue"',
	opacity: 'number'
});

export const testForm = form(TestFormSchema, async (data) => {
	console.log('Your favourite colour is:', data.colour);
	console.log('Your chosen opacity is:', data.opacity);
});
