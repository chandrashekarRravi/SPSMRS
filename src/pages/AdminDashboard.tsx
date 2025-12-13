import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { 
  Users, 
  BookOpen, 
  Image, 
  Mail, 
  Settings, 
  BarChart3, 
  GraduationCap,
  Plus,
  Trash2,
  Eye,
  Home,
  Info,
  Phone
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const AdminDashboard = () => {
  const { t } = useLanguage();
  const { user, getAllMarks, addMarks } = useAuth();
  const { toast } = useToast();
  const allMarks = getAllMarks();

  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    grade: '',
  });

  const [subjects, setSubjects] = useState([
    { name: 'Mathematics', marks: 0, maxMarks: 100 },
    { name: 'Science', marks: 0, maxMarks: 100 },
    { name: 'English', marks: 0, maxMarks: 100 },
    { name: 'Social Studies', marks: 0, maxMarks: 100 },
    { name: 'Kannada', marks: 0, maxMarks: 100 },
  ]);

  const handleAddMarks = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newStudent.name || !newStudent.email || !newStudent.grade) {
      toast({
        title: 'Error',
        description: 'Please fill in all student details',
        variant: 'destructive',
      });
      return;
    }

    addMarks({
      studentId: newStudent.email,
      studentName: newStudent.name,
      grade: newStudent.grade,
      subjects: subjects,
    });

    toast({
      title: 'Success!',
      description: `Marks uploaded for ${newStudent.name}`,
    });

    setNewStudent({ name: '', email: '', grade: '' });
    setSubjects(subjects.map(s => ({ ...s, marks: 0 })));
  };

  const updateSubjectMarks = (index: number, marks: number) => {
    const updated = [...subjects];
    updated[index].marks = Math.min(marks, updated[index].maxMarks);
    setSubjects(updated);
  };

  const quickLinks = [
    { icon: Home, label: 'Home Page', path: '/', description: 'View and manage home page' },
    { icon: Info, label: 'About Page', path: '/about', description: 'Edit about information' },
    { icon: BookOpen, label: 'Education', path: '/education', description: 'Manage curriculum' },
    { icon: Image, label: 'Gallery', path: '/gallery', description: 'Manage photos & videos' },
    { icon: Phone, label: 'Contact', path: '/contact', description: 'View contact submissions' },
  ];

  const stats = [
    { icon: Users, label: 'Total Students', value: allMarks.length.toString(), color: 'bg-blue-500' },
    { icon: GraduationCap, label: 'Classes', value: '12', color: 'bg-green-500' },
    { icon: BookOpen, label: 'Subjects', value: '8', color: 'bg-purple-500' },
    { icon: BarChart3, label: 'Avg. Performance', value: '85%', color: 'bg-orange-500' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-muted">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Header */}
        <section className="hero-gradient py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
                <Settings className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground">
                  Admin Dashboard
                </h1>
                <p className="text-primary-foreground/80 mt-1">
                  Welcome, {user?.name} - Manage all school operations
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="container mx-auto px-4 -mt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-card rounded-xl p-6 card-shadow">
                <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mb-4`}>
                  <stat.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <section className="container mx-auto px-4 py-8">
          <Tabs defaultValue="marks" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="marks" className="gap-2">
                <GraduationCap className="h-4 w-4" />
                Manage Marks
              </TabsTrigger>
              <TabsTrigger value="students" className="gap-2">
                <Users className="h-4 w-4" />
                View Students
              </TabsTrigger>
              <TabsTrigger value="pages" className="gap-2">
                <BookOpen className="h-4 w-4" />
                Quick Links
              </TabsTrigger>
            </TabsList>

            {/* Upload Marks Tab */}
            <TabsContent value="marks">
              <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Upload Student Marks
                </h2>
                
                <form onSubmit={handleAddMarks} className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Student Name</label>
                      <Input
                        value={newStudent.name}
                        onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                        placeholder="Enter student name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Student Email</label>
                      <Input
                        type="email"
                        value={newStudent.email}
                        onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                        placeholder="student@email.com"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Grade/Class</label>
                      <Input
                        value={newStudent.grade}
                        onChange={(e) => setNewStudent({ ...newStudent, grade: e.target.value })}
                        placeholder="e.g., 10th Standard"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Subject Marks</h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {subjects.map((subject, index) => (
                        <div key={index} className="space-y-2">
                          <label className="text-sm font-medium text-foreground">
                            {subject.name} (out of {subject.maxMarks})
                          </label>
                          <Input
                            type="number"
                            min="0"
                            max={subject.maxMarks}
                            value={subject.marks}
                            onChange={(e) => updateSubjectMarks(index, parseInt(e.target.value) || 0)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="gap-2">
                    <Plus className="h-5 w-5" />
                    Upload Marks
                  </Button>
                </form>
              </div>
            </TabsContent>

            {/* View Students Tab */}
            <TabsContent value="students">
              <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  All Student Records
                </h2>

                {allMarks.length > 0 ? (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Student Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Grade</TableHead>
                          <TableHead>Total Marks</TableHead>
                          <TableHead>Percentage</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {allMarks.map((student, index) => {
                          const totalMarks = student.subjects.reduce((sum, s) => sum + s.marks, 0);
                          const maxMarks = student.subjects.reduce((sum, s) => sum + s.maxMarks, 0);
                          const percentage = ((totalMarks / maxMarks) * 100).toFixed(1);
                          
                          return (
                            <TableRow key={index}>
                              <TableCell className="font-medium">{student.studentName}</TableCell>
                              <TableCell>{student.studentId}</TableCell>
                              <TableCell>{student.grade}</TableCell>
                              <TableCell>{totalMarks}/{maxMarks}</TableCell>
                              <TableCell>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  parseFloat(percentage) >= 80 ? 'bg-green-100 text-green-700' :
                                  parseFloat(percentage) >= 60 ? 'bg-yellow-100 text-yellow-700' :
                                  'bg-red-100 text-red-700'
                                }`}>
                                  {percentage}%
                                </span>
                              </TableCell>
                              <TableCell>
                                <div className="flex gap-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm" className="text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No student records yet</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Upload marks using the "Manage Marks" tab
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Quick Links Tab */}
            <TabsContent value="pages">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quickLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.path}
                    className="bg-card rounded-xl p-6 card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <link.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{link.label}</h3>
                    <p className="text-muted-foreground text-sm">{link.description}</p>
                  </Link>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
