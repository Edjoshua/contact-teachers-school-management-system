import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface Teacher {
  id: number;
  name: string;
  subject: string;
}

const teachers: Teacher[] = [
  { id: 1, name: "Abram Korsgaard", subject: "Introduction to Computer Science (CSC 101)" },
  { id: 2, name: "Martin George", subject: "Introduction to Problem Solving (CSC 102)" },
  { id: 3, name: "Jordyn Septimus", subject: "Introduction to Programming (CSC 103)" },
  { id: 4, name: "Omar Bergson", subject: "Elementary Mathematics I (MAT 101)" },
  { id: 5, name: "Lincoln Dias", subject: "Elementary Mathematics II (CSC 102)" },
  { id: 6, name: "Tatiana Passaquindici Arcand", subject: "General Physics I (PHY 101)" },
  { id: 7, name: "Phillip Baptista", subject: "General Physics II (PHY 102)" },
  { id: 8, name: "James Baptista", subject: "Use of English (GNS 101)" },
  { id: 9, name: "Madelyn Rhiel Madsen", subject: "Nigerian Peoples & Culture (GNS 111)" },
  { id: 10, name: "Desirae Bator", subject: "Data Structures and Algorithms (CSC 201)" },
  { id: 11, name: "Jaxson Curtis", subject: "Introduction to Computer Science (CSC 201)" },
  { id: 12, name: "Carla Geidt", subject: "Computer Architecture (CSC 202)" },
  { id: 13, name: "Kierra Vetrovs", subject: "Object-Oriented Programming (CSC 203)" },
  { id: 14, name: "Alfonso Lipshutz", subject: "Operating Systems (CSC 204)" },
  { id: 15, name: "Dulce Passaquindici Arcand", subject: "Linear Algebra (MAT 201)" },
  { id: 16, name: "Davis Westervelt", subject: "Logic & Critical Thinking (GNS 211)" },
  { id: 17, name: "Marley Press", subject: "Design and Analysis of Algorithms (CSC 301)" },
];

const TeachersTable = () => {
  const handleContact = (teacherName: string) => {
    toast.success(`Contacting ${teacherName}`, {
      description: "Opening contact form...",
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Teacher
              </th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Subject
              </th>
              <th className="text-right px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {teachers.map((teacher) => (
              <tr 
                key={teacher.id} 
                className="hover:bg-muted/20 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground font-medium text-sm w-6">
                      {teacher.id}
                    </span>
                    <span className="text-foreground font-medium">
                      {teacher.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-foreground">
                  {teacher.subject}
                </td>
                <td className="px-6 py-4 text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleContact(teacher.name)}
                    className="hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                  >
                    Contact
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeachersTable;
