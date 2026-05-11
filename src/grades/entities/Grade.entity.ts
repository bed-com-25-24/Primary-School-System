import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, AfterLoad } from "typeorm";
import { getSubjectName } from "src/common/utils/subject.util";

@Entity('grades')
export class Grade {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'number' })
    classId!: number;

    @Column({ type: 'number' })
    studentId!: number;

    @Column({ type: 'number' })
    subjectId!: number;

    @Column({ name: 'term', type: 'number' })
    term!: number;

    @Column({ type: 'decimal', precision: 5, scale: 2 })
    score!: number;

    @CreateDateColumn()
    createAt!: Date;

    @UpdateDateColumn()
    updateAt!: Date;

    subjectName?: string;

    @AfterLoad()
    populateSubjectName() {
        if (this.subjectId) {
            this.subjectName = getSubjectName(this.subjectId);
        }
    }
}