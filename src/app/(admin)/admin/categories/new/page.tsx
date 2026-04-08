import CategoryForm from "../CategoryForm";

export default function NewCategoryPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">New Category</h1>
      <CategoryForm />
    </div>
  );
}
