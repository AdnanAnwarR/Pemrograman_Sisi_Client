import { mahasiswaList } from "@/data/Dummy";
import Card from "@/pages/Admin/Components/Card";
import Heading from "@/pages/Admin/Components/Heading";
import { useAuthStateContext } from "@/pages/Auth/AuthContext";

const stats = [
  {
    label: "Total Mahasiswa",
    value: mahasiswaList.length,
    icon: "🎓",
    color: "bg-blue-500",
  },
  {
    label: "Mahasiswa Aktif",
    value: mahasiswaList.length,
    icon: "✅",
    color: "bg-green-500",
  },
  { label: "Dosen", value: 12, icon: "👨‍🏫", color: "bg-yellow-500" },
  { label: "Mata Kuliah", value: 24, icon: "📚", color: "bg-purple-500" },
];

const Dashboard = () => {
  const { user } = useAuthStateContext();
  const permissions = user?.permission ?? [];
  const canViewStats = permissions.includes("mahasiswa.read");

  return (
    <div className="space-y-6">
      <Card>
        <Heading as="h2" align="left" className="mb-0">
          Dashboard
        </Heading>
        <p className="text-gray-600 mt-2">
          Selamat datang di dashboard. Silakan pilih menu di sidebar.
        </p>
      </Card>

      {canViewStats && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800">
                    {stat.value}
                  </p>
                </div>
                <span
                  className={`${stat.color} text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl`}
                >
                  {stat.icon}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
