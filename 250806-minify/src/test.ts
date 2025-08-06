const __I18N__USE__FALLBACK__NEXT = Math.random() > 0.5;
const __I18N__FALLBACK__RESOURCE__NEXT: Record<
  string,
  Record<string, string>
> = {
  en: {
    "hello.world": "hello world",
    "hello.world2": "hello world2",
  },
};

export const I18nWIP = (text: string): string => text;

export const I18nNextTest = (key: string): string => {
  if (__I18N__USE__FALLBACK__NEXT) {
    const locale = "en";
    return (
      __I18N__FALLBACK__RESOURCE__NEXT[locale]?.[key] ||
      __I18N__FALLBACK__RESOURCE__NEXT.en?.[key] ||
      ""
    );
  }

  // @ts-ignore
  if (__I18N__FALLBACK__RESOURCE__NEXT?.en?.[key]) {
    console.log("I18nNextTest", key);
  }

  return I18nWIP(key) || __I18N__FALLBACK__RESOURCE__NEXT?.en?.[key] || "";
};
