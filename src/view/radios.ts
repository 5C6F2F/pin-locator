const radiosOf = (name: string): readonly HTMLInputElement[] => [
  ...document.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${name}"]`),
];

export const syncRadios = (name: string, value: string): void =>
  radiosOf(name).forEach((radio) => {
    radio.checked = radio.value === value;
  });

export const onRadioChange = (name: string, handler: (value: string) => void): void =>
  radiosOf(name).forEach((radio) => radio.addEventListener("change", () => handler(radio.value)));
