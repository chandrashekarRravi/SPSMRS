import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth, StudentMarks } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BookOpen, Plus, Trash2, Save, GraduationCap } from 'lucide-react';

const defaultSubjects = [
  { name: 'Mathematics', marks: 0, maxMarks: 100 },
  { name: 'Science', marks: 0, maxMarks: 100 },
  { name: 'English', marks: 0, maxMarks: 100 },
  { name: 'Social Studies', marks: 0, maxMarks: 100 },
  { name: 'Kannada', marks: 0, maxMarks: 100 },
];

const TeacherDashboard = () => {
  const { t } = useLanguage();
  const { user, addMarks, marks } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    studentName: '',
    studentEmail: '',
    grade: '',
  });

  const [subjects, setSubjects] = useState(defaultSubjects);

  const handleSubjectMarksChange = (index: number, value: string) => {
    const newSubjects = [...subjects];
    newSubjects[index].marks = parseInt(value) || 0;
    setSubjects(newSubjects);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.studentName || !formData.studentEmail || !formData.grade) {
      toast({
        title: 'Error',
        description: 'Please fill in all student details',
        variant: 'destructive',
      });
      return;
    }

    const marksData: StudentMarks = {
      studentId: formData.studentEmail,
      studentName: formData.studentName,
      grade: formData.grade,
      subjects: subjects.map(s => ({ ...s })),
    };

    addMarks(marksData);

    toast({
      title: 'Success!',
      description: `Marks saved for ${formData.studentName}`,
    });

    // Reset form
    setFormData({ studentName: '', studentEmail: '', grade: '' });
    setSubjects(defaultSubjects.map(s => ({ ...s, marks: 0 })));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20 bg-muted">
        {/* Header */}
        <section className="hero-gradient py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground">
                  {t('welcomeBack')}, {user?.name}
                </h1>
                <p className="text-primary-foreground/80">Teacher Dashboard</p>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Upload Form */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Plus className="h-6 w-6 text-primary" />
                    {t('uploadMarks')}
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Student Info */}
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">{t('studentName')}</label>
                        <Input
                          value={formData.studentName}
                          onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                          placeholder="Enter student name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Student Email</label>
                        <Input
                          type="email"
                          value={formData.studentEmail}
                          onChange={(e) => setFormData({ ...formData, studentEmail: e.target.value })}
                          placeholder="student@email.com"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">{t('studentGrade')}</label>
                        <Select
                          value={formData.grade}
                          onValueChange={(value) => setFormData({ ...formData, grade: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select grade" />
                          </SelectTrigger>
                          <SelectContent>
                            {[...Array(12)].map((_, i) => (
                              <SelectItem key={i + 1} value={`Grade ${i + 1}`}>
                                Grade {i + 1}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Subjects Table */}
                    <div className="border rounded-xl overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted">
                            <TableHead>{t('subject')}</TableHead>
                            <TableHead className="text-center">{t('marks')}</TableHead>
                            <TableHead className="text-center">Max Marks</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {subjects.map((subject, index) => (
                            <TableRow key={index}>
                              <TableCell className="font-medium">{subject.name}</TableCell>
                              <TableCell className="text-center">
                                <Input
                                  type="number"
                                  min="0"
                                  max={subject.maxMarks}
                                  value={subject.marks}
                                  onChange={(e) => handleSubjectMarksChange(index, e.target.value)}
                                  className="w-24 mx-auto text-center"
                                />
                              </TableCell>
                              <TableCell className="text-center text-muted-foreground">
                                {subject.maxMarks}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    <Button type="submit" size="lg" className="w-full gap-2">
                      <Save className="h-5 w-5" />
                      {t('saveMarks')}
                    </Button>
                  </form>
                </div>
              </div>

              {/* Recent Uploads */}
              <div>
                <div className="bg-card rounded-2xl p-6 card-shadow">
                  <h2 className="font-heading text-lg font-bold text-foreground mb-4">
                    Recent Uploads
                  </h2>
                  {marks.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <GraduationCap className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>{t('noMarksYet')}</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {marks.slice(-5).reverse().map((mark, index) => (
                        <div
                          key={index}
                          className="p-4 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                        >
                          <div className="font-medium text-foreground">{mark.studentName}</div>
                          <div className="text-sm text-muted-foreground">{mark.grade}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {mark.subjects.length} subjects
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TeacherDashboard;
