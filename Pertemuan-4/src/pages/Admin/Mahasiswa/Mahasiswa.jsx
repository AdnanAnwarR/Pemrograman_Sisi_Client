import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Card from "@/pages/Admin/Components/Card";
import Heading from "@/pages/Admin/Components/Heading";
import Button from "@/pages/Admin/Components/Button";
import MahasiswaTable from "@/pages/Admin/Mahasiswa/MahasiswaTable";
import MahasiswaModal from "@/pages/Admin/Mahasiswa/MahasiswaModal";

import {
  getAllMahasiswa,
  storeMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
} from "@/Utils/Apis/MahasiswaApi";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastError, toastSuccess } from "@/Utils/Helpers/ToastHelpers";
import { useAuthStateContext } from "@/pages/Auth/AuthContext";

const Mahasiswa = () => {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [form, setForm] = useState({
    id: null,
    nim: "",
    nama: "",
  });

  const navigate = useNavigate();
  const { user } = useAuthStateContext();
  const permissions = user?.permission ?? [];

  const fetchMahasiswa = async () => {
    try {
      const res = await getAllMahasiswa();
      setMahasiswa(res.data);
    } catch {
      toastError("Gagal mengambil data mahasiswa");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isActive = true;

    getAllMahasiswa()
      .then((res) => {
        if (isActive) setMahasiswa(res.data);
      })
      .catch(() => {
        if (isActive) toastError("Gagal mengambil data mahasiswa");
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const openAddModal = () => {
    setIsEdit(false);
    setForm({ id: null, nim: "", nama: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (mhs) => {
    setIsEdit(true);
    setForm({ id: mhs.id, nim: mhs.nim, nama: mhs.nama });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsEdit(false);
    setForm({ id: null, nim: "", nama: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nim || !form.nama) {
      toastError("NIM dan Nama wajib diisi");
      return;
    }

    if (isEdit) {
      confirmUpdate(async () => {
        try {
          await updateMahasiswa(form.id, {
            nim: form.nim,
            nama: form.nama,
          });
          toastSuccess("Data berhasil diperbarui");
          closeModal();
          fetchMahasiswa();
        } catch {
          toastError("Gagal memperbarui data mahasiswa");
        }
      });
    } else {
      const exists = mahasiswa.find((m) => m.nim === form.nim);
      if (exists) {
        toastError("NIM sudah terdaftar!");
        return;
      }

      try {
        await storeMahasiswa({ nim: form.nim, nama: form.nama });
        toastSuccess("Data berhasil ditambahkan");
        closeModal();
        fetchMahasiswa();
      } catch {
        toastError("Gagal menambahkan data mahasiswa");
      }
    }
  };

  const handleDelete = (id) => {
    confirmDelete(async () => {
      try {
        await deleteMahasiswa(id);
        toastSuccess("Data berhasil dihapus");
        fetchMahasiswa();
      } catch {
        toastError("Gagal menghapus data mahasiswa");
      }
    });
  };

  return (
    <>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <Heading as="h2" className="mb-0 text-left">
            Daftar Mahasiswa
          </Heading>
          {permissions.includes("mahasiswa.create") && (
            <Button onClick={openAddModal}>+ Tambah Mahasiswa</Button>
          )}
        </div>

        {permissions.includes("mahasiswa.read") &&
          (isLoading ? (
            <p className="text-gray-500">Memuat data mahasiswa...</p>
          ) : mahasiswa.length === 0 ? (
            <p className="text-gray-500">Belum ada data mahasiswa.</p>
          ) : (
            <MahasiswaTable
              data={mahasiswa}
              onEdit={openEditModal}
              onDelete={handleDelete}
              onDetail={(id) => navigate(`/admin/mahasiswa/${id}`)}
            />
          ))}

        <MahasiswaModal
          isOpen={isModalOpen}
          isEdit={isEdit}
          form={form}
          onChange={handleChange}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      </Card>
    </>
  );
};

export default Mahasiswa;
