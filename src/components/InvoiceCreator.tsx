import { InvoiceCreatorInteractive } from './InvoiceCreatorInteractive';

export function InvoiceCreator() {
  return (
    <section className="hidden md:block bg-white px-[16px] md:px-[36px] py-12 md:py-24">
      <div className="w-full flex justify-center">
        <InvoiceCreatorInteractive />
      </div>
    </section>
  );
}
