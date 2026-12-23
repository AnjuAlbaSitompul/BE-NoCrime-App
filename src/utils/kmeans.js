import { kmeans } from "ml-kmeans";
import { prismaClient } from "../application/database.js";

const LEVELS = ["LOW", "MEDIUM", "HIGH"];

// Centroid awal sesuai artikel: kecamatan terendah, median, dan tertinggi.
const initialCentroids = (values, k) => {
  const sorted = [...new Set(values)].sort((a, b) => a - b);
  if (k === 1) return [[sorted[0]]];
  if (k === 2) return [[sorted[0]], [sorted[sorted.length - 1]]];
  return [
    [sorted[0]],
    [sorted[Math.floor(sorted.length / 2)]],
    [sorted[sorted.length - 1]],
  ];
};

const clusterDanger = (dataResult) => {
  if (dataResult.length === 0) return [];

  const values = dataResult.map((item) => item.kriminal);
  const k = Math.min(LEVELS.length, new Set(values).size);
  const result = kmeans(
    values.map((v) => [v]),
    k,
    { initialization: initialCentroids(values, k) }
  );

  // Urutkan cluster dari centroid terkecil (LOW) ke terbesar (HIGH).
  const rank = result.centroids
    .map((c, i) => ({ i, v: c[0] }))
    .sort((a, b) => a.v - b.v)
    .reduce((acc, { i }, r) => ({ ...acc, [i]: r }), {});

  return dataResult.map((item, index) => ({
    name: item.name,
    jumlah: item.kriminal,
    level: LEVELS[rank[result.clusters[index]]],
  }));
};

const KMeans = async () => {
  const data = await prismaClient.subdistrict.findMany({
    select: {
      name: true,
      _count: { select: { Report: { where: { status: true } } } },
    },
  });

  return clusterDanger(
    data.map((item) => ({ name: item.name, kriminal: item._count.Report }))
  );
};

export { KMeans, clusterDanger };
