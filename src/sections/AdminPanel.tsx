import { useState, useRef } from 'react';
import { usePortfolio } from '@/hooks/usePortfolio';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Plus,
  Edit2,
  Trash2,
  X,
  Save,
  Image as ImageIcon,
  Calendar,
  Tag,
  Star,
  Settings,
  FolderOpen,
  LogOut,
  Check,
  AlertCircle,
  Mail,
  Globe,
  Instagram,
  Dribbble,
  Linkedin,
  Palette,
  FileText,
} from 'lucide-react';

export function AdminPanel() {
  const { isAuthenticated, logout } = useAuth();
  const { data, addProject, updateProject, deleteProject, updateSettings, uploadImage } = usePortfolio();
  
  const [isOpen, setIsOpen] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProject, setEditingProject] = useState<typeof data.projects[0] | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [settingsSuccess, setSettingsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Logo',
    year: new Date().getFullYear().toString(),
    description: '',
    image: '',
    featured: false,
  });

  const [settingsForm, setSettingsForm] = useState({
    contactEmail: data.contactEmail,
    contactPhone: data.contactPhone,
    aboutText: data.aboutText,
    socialLinks: { ...data.socialLinks },
  });

  if (!isAuthenticated) return null;

  const resetForm = () => {
    setFormData({
      title: '',
      category: 'Logo',
      year: new Date().getFullYear().toString(),
      description: '',
      image: '',
      featured: false,
    });
    setEditingProject(null);
    setUploadError(null);
    setUploadSuccess(false);
  };

  const handleNewProject = () => {
    resetForm();
    setShowProjectForm(true);
  };

  const handleEdit = (project: typeof data.projects[0]) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      category: project.category,
      year: project.year,
      description: project.description,
      image: project.image,
      featured: project.featured,
    });
    setShowProjectForm(true);
  };

  const handleSave = () => {
    if (!formData.title || !formData.image) {
      setUploadError('El título y la imagen son obligatorios');
      return;
    }

    if (editingProject) {
      updateProject(editingProject.id, formData);
    } else {
      addProject(formData);
    }

    setUploadSuccess(true);
    setTimeout(() => {
      setShowProjectForm(false);
      resetForm();
    }, 1000);
  };

  const handleDelete = (id: string) => {
    deleteProject(id);
    setShowDeleteConfirm(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Por favor selecciona un archivo de imagen válido');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('La imagen debe ser menor a 5MB');
      return;
    }

    try {
      setUploadError(null);
      const imageUrl = await uploadImage(file);
      setFormData((prev) => ({ ...prev, image: imageUrl }));
    } catch (error) {
      setUploadError('Error al subir la imagen. Intenta de nuevo.');
    }
  };

  const handleSaveSettings = () => {
    updateSettings(settingsForm);
    setSettingsSuccess(true);
    setTimeout(() => setSettingsSuccess(false), 2000);
  };

  return (
    <>
      {/* Botón flotante de configuración */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-[#40E0D0] rounded-full flex items-center justify-center shadow-lg shadow-[#40E0D0]/30 hover:scale-110 transition-transform duration-300"
        >
          <Settings className="w-6 h-6 text-black" />
        </button>
      </div>

      {/* Panel Principal de Administración */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-[#1a1a2e] border-white/10 text-white">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-2xl font-bold text-white flex items-center gap-3">
                  <img src="/logo.png" alt="" className="h-8 object-contain" />
                  Panel de Administración
                </DialogTitle>
                <DialogDescription className="text-gray-400">
                  Gestiona tus proyectos y configuración del sitio
                </DialogDescription>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Cerrar sesión
              </button>
            </div>
          </DialogHeader>

          <Tabs defaultValue="projects" className="mt-6">
            <TabsList className="bg-white/5 border border-white/10">
              <TabsTrigger value="projects" className="data-[state=active]:bg-[#40E0D0] data-[state=active]:text-black">
                <FolderOpen className="w-4 h-4 mr-2" />
                Proyectos
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-[#40E0D0] data-[state=active]:text-black">
                <Settings className="w-4 h-4 mr-2" />
                Configuración
              </TabsTrigger>
            </TabsList>

            {/* Pestaña de Proyectos */}
            <TabsContent value="projects" className="mt-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">Mis Proyectos</h3>
                  <p className="text-gray-400 text-sm">Administra tus logos y proyectos de branding</p>
                </div>
                <Button
                  onClick={handleNewProject}
                  className="bg-[#40E0D0] text-black hover:bg-[#40E0D0]/90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nuevo Proyecto
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-colors"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-white truncate">{project.title}</h4>
                        {project.featured && <Star className="w-4 h-4 text-[#40E0D0] fill-[#40E0D0]" />}
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          {project.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {project.year}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(project)}
                        className="p-2 bg-white/5 rounded-lg hover:bg-[#40E0D0]/20 hover:text-[#40E0D0] transition-colors"
                        title="Editar"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setShowDeleteConfirm(project.id)}
                        className="p-2 bg-white/5 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {data.projects.length === 0 && (
                <div className="text-center py-12">
                  <FolderOpen className="w-16 h-16 mx-auto text-gray-600 mb-4" />
                  <p className="text-gray-400">No hay proyectos aún</p>
                  <p className="text-gray-500 text-sm">Haz clic en "Nuevo Proyecto" para agregar uno</p>
                </div>
              )}
            </TabsContent>

            {/* Pestaña de Configuración */}
            <TabsContent value="settings" className="mt-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Configuración del Sitio</h3>
                <p className="text-gray-400 text-sm">Personaliza la información de contacto y redes sociales</p>
              </div>

              <div className="space-y-6">
                {/* Sección de Contacto */}
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <h4 className="text-white font-medium mb-4 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#40E0D0]" />
                    Información de Contacto
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-300 text-sm">Email de contacto</Label>
                      <Input
                        value={settingsForm.contactEmail}
                        onChange={(e) => setSettingsForm((prev) => ({ ...prev, contactEmail: e.target.value }))}
                        className="bg-white/5 border-white/10 text-white mt-1"
                        placeholder="tu@email.com"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-300 text-sm">Teléfono</Label>
                      <Input
                        value={settingsForm.contactPhone}
                        onChange={(e) => setSettingsForm((prev) => ({ ...prev, contactPhone: e.target.value }))}
                        className="bg-white/5 border-white/10 text-white mt-1"
                        placeholder="+52 123 456 7890"
                      />
                    </div>
                  </div>
                </div>

                {/* Sección de Acerca de */}
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <h4 className="text-white font-medium mb-4 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#40E0D0]" />
                    Texto del Portafolio
                  </h4>
                  <div>
                    <Label className="text-gray-300 text-sm">Descripción del portafolio</Label>
                    <Textarea
                      value={settingsForm.aboutText}
                      onChange={(e) => setSettingsForm((prev) => ({ ...prev, aboutText: e.target.value }))}
                      className="bg-white/5 border-white/10 text-white mt-1"
                      rows={3}
                      placeholder="Describe tu trabajo..."
                    />
                  </div>
                </div>

                {/* Sección de Redes Sociales */}
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <h4 className="text-white font-medium mb-4 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#40E0D0]" />
                    Redes Sociales
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-300 text-sm flex items-center gap-1">
                        <Instagram className="w-3 h-3" /> Instagram
                      </Label>
                      <Input
                        value={settingsForm.socialLinks.instagram}
                        onChange={(e) => setSettingsForm((prev) => ({
                          ...prev,
                          socialLinks: { ...prev.socialLinks, instagram: e.target.value }
                        }))}
                        className="bg-white/5 border-white/10 text-white mt-1"
                        placeholder="https://instagram.com/tuusuario"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-300 text-sm flex items-center gap-1">
                        <Palette className="w-3 h-3" /> Behance
                      </Label>
                      <Input
                        value={settingsForm.socialLinks.behance}
                        onChange={(e) => setSettingsForm((prev) => ({
                          ...prev,
                          socialLinks: { ...prev.socialLinks, behance: e.target.value }
                        }))}
                        className="bg-white/5 border-white/10 text-white mt-1"
                        placeholder="https://behance.net/tuusuario"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-300 text-sm flex items-center gap-1">
                        <Dribbble className="w-3 h-3" /> Dribbble
                      </Label>
                      <Input
                        value={settingsForm.socialLinks.dribbble}
                        onChange={(e) => setSettingsForm((prev) => ({
                          ...prev,
                          socialLinks: { ...prev.socialLinks, dribbble: e.target.value }
                        }))}
                        className="bg-white/5 border-white/10 text-white mt-1"
                        placeholder="https://dribbble.com/tuusuario"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-300 text-sm flex items-center gap-1">
                        <Linkedin className="w-3 h-3" /> LinkedIn
                      </Label>
                      <Input
                        value={settingsForm.socialLinks.linkedin}
                        onChange={(e) => setSettingsForm((prev) => ({
                          ...prev,
                          socialLinks: { ...prev.socialLinks, linkedin: e.target.value }
                        }))}
                        className="bg-white/5 border-white/10 text-white mt-1"
                        placeholder="https://linkedin.com/in/tuusuario"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleSaveSettings}
                  className="w-full bg-[#40E0D0] text-black hover:bg-[#40E0D0]/90"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Guardar Configuración
                </Button>

                {settingsSuccess && (
                  <div className="flex items-center justify-center gap-2 text-green-400 text-sm bg-green-500/10 py-2 rounded-lg">
                    <Check className="w-4 h-4" />
                    Configuración guardada exitosamente
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Diálogo para Crear/Editar Proyecto */}
      <Dialog open={showProjectForm} onOpenChange={setShowProjectForm}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto bg-[#1a1a2e] border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
              {editingProject ? <Edit2 className="w-5 h-5 text-[#40E0D0]" /> : <Plus className="w-5 h-5 text-[#40E0D0]" />}
              {editingProject ? 'Editar Proyecto' : 'Nuevo Proyecto'}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {editingProject ? 'Modifica los detalles de tu proyecto' : 'Agrega un nuevo proyecto a tu portafolio'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <Label className="text-white">Título *</Label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                className="bg-white/5 border-white/10 text-white mt-1"
                placeholder="Nombre del proyecto"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-white">Categoría</Label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white mt-1"
                >
                  <option value="Logo">Logo</option>
                  <option value="Branding">Branding</option>
                </select>
              </div>
              <div>
                <Label className="text-white">Año</Label>
                <Input
                  value={formData.year}
                  onChange={(e) => setFormData((prev) => ({ ...prev, year: e.target.value }))}
                  className="bg-white/5 border-white/10 text-white mt-1"
                  placeholder="2024"
                />
              </div>
            </div>

            <div>
              <Label className="text-white">Descripción</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                className="bg-white/5 border-white/10 text-white mt-1"
                rows={3}
                placeholder="Describe el proyecto..."
              />
            </div>

            <div>
              <Label className="text-white">Imagen *</Label>
              <div className="mt-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                
                {formData.image ? (
                  <div className="relative">
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => setFormData((prev) => ({ ...prev, image: '' }))}
                      className="absolute top-2 right-2 p-1 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-40 border-2 border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-[#40E0D0]/50 hover:bg-[#40E0D0]/5 transition-colors"
                  >
                    <ImageIcon className="w-8 h-8 text-gray-400" />
                    <span className="text-gray-400 text-sm">Haz clic para subir imagen</span>
                    <span className="text-gray-500 text-xs">Máximo 5MB</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
              <Switch
                checked={formData.featured}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, featured: checked }))}
              />
              <div>
                <Label className="text-white cursor-pointer">Marcar como destacado</Label>
                <p className="text-gray-400 text-xs">Aparecerá en la sección "Marcas Destacadas"</p>
              </div>
            </div>

            {uploadError && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 p-3 rounded-lg">
                <AlertCircle className="w-4 h-4" />
                {uploadError}
              </div>
            )}

            {uploadSuccess && (
              <div className="flex items-center gap-2 text-green-400 text-sm bg-green-500/10 p-3 rounded-lg">
                <Check className="w-4 h-4" />
                Proyecto guardado exitosamente
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowProjectForm(false);
                  resetForm();
                }}
                className="flex-1 border-white/10 text-white hover:bg-white/10"
              >
                <X className="w-4 h-4 mr-2" />
                Cancelar
              </Button>
              <Button
                onClick={handleSave}
                className="flex-1 bg-[#40E0D0] text-black hover:bg-[#40E0D0]/90"
              >
                <Save className="w-4 h-4 mr-2" />
                Guardar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Diálogo de Confirmación para Eliminar */}
      <Dialog open={!!showDeleteConfirm} onOpenChange={() => setShowDeleteConfirm(null)}>
        <DialogContent className="max-w-sm bg-[#1a1a2e] border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-red-400" />
              ¿Eliminar proyecto?
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Esta acción no se puede deshacer. El proyecto se eliminará permanentemente de tu portafolio.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => setShowDeleteConfirm(null)}
              className="flex-1 border-white/10 text-white hover:bg-white/10"
            >
              Cancelar
            </Button>
            <Button
              onClick={() => showDeleteConfirm && handleDelete(showDeleteConfirm)}
              className="flex-1 bg-red-500 text-white hover:bg-red-600"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Eliminar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
