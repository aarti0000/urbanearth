import prisma from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function PrismaTestPage() {
  const [productCount, userCount] = await Promise.all([
    prisma.product.count(),
    prisma.user.count(),
  ]);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Prisma 7 Test</h1>

      <p className="mt-4">
        Database connection: Successful
      </p>

      <p className="mt-2">
        Total products: {productCount}
      </p>

      <p className="mt-2">
        Total users: {userCount}
      </p>
    </main>
  );
}
