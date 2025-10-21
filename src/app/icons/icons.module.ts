import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Album, ArrowRight, BookType, Calendar, Check, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, CircleCheck, ClipboardList, EllipsisVertical, FileUp, FolderOpen, GraduationCap, Link, Link2, LucideAngularModule, MailPlus, MoveRight, NotebookPen, NotepadText, Pencil, Plus, Save, School, StickyNote, Trash2, UserPlus, UserRoundPlus, View, X } from 'lucide-angular';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    LucideAngularModule.pick({
      UserRoundPlus,
      NotebookPen,
      BookType,
      School,
      X,
      Plus,
      Save,
      ChevronRight,
      ChevronsRight,
      ChevronLeft,
      ChevronsLeft,
      MailPlus,
      Check,
      GraduationCap,
      UserPlus,
      CircleCheck,
      View,
      Pencil,
      Trash2,
      MoveRight,
      ArrowRight,
      FileUp,
      Link2,
      Album,
      EllipsisVertical,
      StickyNote,
      Calendar,
      FolderOpen,
      Link,
      ClipboardList
    })
  ],
  exports: [LucideAngularModule]
})
export class IconsModule { }
