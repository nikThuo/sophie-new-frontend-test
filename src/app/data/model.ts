//Email
export class Email {
  id: number;
  email: string;
  verified: boolean;
  dateVerified: number;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.email = json.email;
    this.verified = json.verified;
    this.dateVerified = json.dateVerified;

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      id: this.id,
      email:  this.email,
      verified:   this.verified,
      dateVerified: this.dateVerified,
      dateCreated:  this.dateCreated,
      dateUpdated:   this.dateUpdated
    };
  }
}

//User
export class User {
  id: number;
  avatarId: number;
  emailId: number;
  username: string;
  firstName: string;
  lastName: string;
  role: string;
  telephone: string;
  gender: string;
  dateOfBirth: number;
  email: Email;
  avatar: Avatar;
  student: Student;
  supervisor: Supervisor;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.avatarId = json.avatarId;
    this.emailId = json.emailId;
    this.username = json.username;
    this.firstName = json.firstName;
    this.lastName = json.lastName;
    this.role = json.role;
    this.telephone = json.telephone;
    this.gender = json.gender;
    this.dateOfBirth = json.dateOfBirth;

    if(json.email != null){
      this.email = new Email();
      this.email.parseFromJSON(json.email);
    }

    if(json.avatar != null){
      this.avatar = new Avatar();
      this.avatar.parseFromJSON(json.avatar);
    }

    if(json.student != null){
      this.student = new Student();
      this.student.parseFromJSON(json.student);
    }

    if(json.supervisor != null){
      this.supervisor = new Supervisor();
      this.supervisor.parseFromJSON(json.supervisor);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      id: this.id,
      avatarId:  this.avatarId,
      emailId:   this.emailId,
      username: this.username,
      firstName:  this.firstName,
      lastName:   this.lastName,
      role: this.role,
      telephone:  this.telephone,
      gender:   this.gender,
      dateOfBirth: this.dateOfBirth,
      dateCreated:  this.dateCreated,
      dateUpdated:   this.dateUpdated
    };
  }
}

//Avatar
export class Avatar {
  id: number;
  linkNormal: string;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.linkNormal = json.linkNormal;

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      id: this.id,
      linkNormal:  this.linkNormal,
      dateCreated:  this.dateCreated,
      dateUpdated:   this.dateUpdated
    };
  }
}



//Student
export class Student {
  id: number;
  userId: number;
  specializationId: number;
  academicUnitId: number;
  degreeId: number;
  studentNo: string;
  staffNo: string;
  level: string;
  academicUnit: AcademicUnit;
  degree: Degree;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.userId = json.userId;
    this.specializationId = json.specializationId;
    this.academicUnitId = json.academicUnitId;
    this.degreeId = json.degreeId;
    this.studentNo = json.studentNo;
    this.staffNo = json.staffNo;
    this.level = json.level;

    //Academic unit
    if(json.academic_unit != null){
      this.academicUnit = new AcademicUnit();
      this.academicUnit.parseFromJSON(json.academic_unit);
    }

    //degree
    if(json.degree != null){
      this.degree = new Degree();
      this.degree.parseFromJSON(json.degree);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      id: this.id,
      userId:  this.userId,
      specializationId:   this.specializationId,
      academicUnitId: this.academicUnitId,
      degreeId:  this.degreeId,
      studentNo:   this.studentNo,
      staffNo: this.staffNo,
      level:  this.level,
      dateCreated:  this.dateCreated,
      dateUpdated:   this.dateUpdated
    };
  }
}

//Supervisor
export class Supervisor {
  id: number;
  userId: number;
  dateContract: number;
  institutionAffiliation: string;
  contractRenewed: boolean;
  external: boolean;
  publications: string;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.userId = json.userId;
    this.dateContract = json.dateContract;
    this.institutionAffiliation = json.institutionAffiliation;
    this.contractRenewed = json.contractRenewed;
    this.external = json.external;
    this.publications = json.publications;

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      id: this.id,
      userId:  this.userId,
      dateContract:   this.dateContract,
      institutionAffiliation: this.institutionAffiliation,
      contractRenewed:  this.contractRenewed,
      external:   this.external,
      publications: this.publications,
      dateCreated:  this.dateCreated,
      dateUpdated:   this.dateUpdated
    };
  }
}

//Audit Log
export class AuditLog {
  id: number;
  userId: number;
  appVersion: string;
  entityType: string;
  entityId: number;
  action: string;
  dateAction: number;
  userAgent: string;
  ipAddress: string;

  dateCreated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.userId = json.userId;
    this.appVersion = json.appVersion;
    this.entityType = json.entityType;
    this.entityId = json.entityId;
    this.action = json.action;
    this.dateAction = json.dateAction;
    this.userAgent = json.userAgent;
    this.ipAddress = json.ipAddress;

    this.dateCreated = json.dateCreated;
  }

  public toJSON() {
    return {
      id: this.id,
      userId:  this.userId,
      appVersion:   this.appVersion,
      entityType: this.entityType,
      entityId:  this.entityId,
      action:   this.action,
      dateAction: this.dateAction,
      userAgent:  this.userAgent,
      ipAddress:   this.ipAddress,

      dateCreated:  this.dateCreated
    };
  }
}

//Academic Unit
export class AcademicUnit {
  id: number;
  emailId: number;
  parentAcademicUnitId: number;
  title: string;
  shortForm: string;
  description: string;
  type: string;
  email: Email;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.emailId = json.emailId;
    this.parentAcademicUnitId = json.parentAcademicUnitId;
    this.title = json.title;
    this.shortForm = json.shortForm;
    this.description = json.description;
    this.type = json.type;

    if(json.email != null){
      this.email = new Email();
      this.email.parseFromJSON(json.email);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      id: this.id,
      emailId:   this.emailId,
      parentAcademicUnitId: this.parentAcademicUnitId,
      title:  this.title,
      shortForm:   this.shortForm,
      description: this.description,
      type:  this.type,

      dateCreated:  this.dateCreated,
      dateUpdated:   this.dateUpdated
    };
  }
}

//Academic Unit Head
export class AcademicUnitHead {
  id: number;
  userId: number;
  academicUnitId: number;
  title: string;
  user: User;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.userId = json.userId;
    this.academicUnitId = json.academicUnitId;
    this.title = json.title;

    if(json.user != null){
      this.user = new User();
      this.user.parseFromJSON(json.user);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      id: this.id,
      userId:  this.userId,
      academicUnitId:   this.academicUnitId,
      title: this.title,

      dateCreated:  this.dateCreated,
      dateUpdated:   this.dateUpdated
    };
  }
}

//Degree
export class Degree {
  id: number;
  title: number;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.title = json.title;

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      id: this.id,
      title:  this.title,
      dateCreated:  this.dateCreated,
      dateUpdated:   this.dateUpdated
    };
  }
}

//Specialization
export class Specialization {
  id: number;
  title: number;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.title = json.title;

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      id: this.id,
      title:  this.title,
      dateCreated:  this.dateCreated,
      dateUpdated:   this.dateUpdated
    };
  }
}

//Resource
export class Resource {
  id: number;
  title: number;
  link: number;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.title = json.title;
    this.link = json.link;

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }
}

//Research
export class Research {
  id: number;
  researchTypeId: number;
  studentId: number;
  title: string;
  progress: number;
  currentStageId: number;
  description: string;
  dateStart: string;
  user: User;
  researchType: ResearchType;
  researchSupervisors: ResearchSupervisor[] = [];

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.researchTypeId = json.researchTypeId;
    this.studentId = json.studentId;
    this.title = json.title;
    this.progress = json.progress;
    this.currentStageId = json.currentStageId;
    this.description = json.description;
    this.dateStart = json.dateStart;

    //user
    if(json.user){
      this.user = new User();
      this.user.parseFromJSON(json.user);
    }

    //Supervisors
    if(json.supervisors){
      for(let i = 0; i < json.supervisors.length; ++i){
        let result = new ResearchSupervisor();
        result.parseFromJSON(json.supervisors[i]);
        this.researchSupervisors.push(result);
      }
    }

    //research type
    if(json.research_type){
      this.researchType = new ResearchType();
      this.researchType.parseFromJSON(json.research_type);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }
}

//Research Type
export class ResearchType {
  id: number;
  title: string;
  description: string;
  researchTypeCheckMarks: ResearchTypeCheckMark[] = [];
  researchStages: ResearchStage[] = [];

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.title = json.title;
    this.description = json.description;

    //Research type check marks
    if(json.research_type_check_marks){
      for(let i = 0; i < json.research_type_check_marks.length; ++i){
        let result = new ResearchTypeCheckMark();
        result.parseFromJSON(json.research_type_check_marks[i]);
        this.researchTypeCheckMarks.push(result);
      }
    }

    //Research stages
    if(json.research_stages){
      for(let i = 0; i < json.research_stages.length; ++i){
        let result = new ResearchStage();
        result.parseFromJSON(json.research_stages[i]);
        this.researchStages.push(result);
      }
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {

    //Research type check mark
    let research_type_check_marks = [];
    for(let i = 0; i < this.researchTypeCheckMarks.length; ++i){
      research_type_check_marks.push(this.researchTypeCheckMarks[i].toJSON())
    }

    //Research stages
    let research_stages = [];
    for(let i = 0; i < this.researchStages.length; ++i){
      research_stages.push(this.researchStages[i].toJSON())
    }

    return {
      title: this.title,
      description: this.description,
      research_stages: research_stages,
      research_type_check_marks: research_type_check_marks
    };
  }
}

//CheckMark
export class CheckMark {
  id: number;
  title: number;
  description: string;
  hasInput: boolean;
  userCheckMark: UserCheckMark;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.title = json.title;
    this.description = json.description;
    this.hasInput = json.hasInput;

    //user check mark
    if(json.user_checkmark){
      this.userCheckMark = new UserCheckMark();
      this.userCheckMark.parseFromJSON(json.user_checkmark);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }
}

//UserCheckMark
export class UserCheckMark {
  id: number;
  userId: number;
  checkMarkId: number;
  researchId: number;
  checked: boolean;
  input: string;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.userId = json.userId;
    this.checkMarkId = json.checkMarkId;
    this.researchId = json.researchId;
    this.checked = json.checked;
    this.input = json.input;

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      checkMarkId: this.checkMarkId,
      researchId: this.researchId,
      checked: this.checked,
      input: this.input
    };
  }
}

//ResearchTypeCheckMark
export class ResearchTypeCheckMark {
  id: number;
  checkMarkId: number;
  researchTypeId: number;
  checkmark: CheckMark;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.checkMarkId = json.checkMarkId;
    this.researchTypeId = json.researchTypeID;

    if(json.checkmark != null){
      this.checkmark = new CheckMark();
      this.checkmark.parseFromJSON(json.checkmark);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      title: this.checkmark.title,
      description: this.checkmark.description,
      hasInput: this.checkmark.hasInput
    };
  }
}

//ResearchStageCheckMark
export class ResearchStageCheckMark {
  id: number;
  checkMarkId: number;
  researchStageId: number;
  checkmark: CheckMark;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.checkMarkId = json.checkMarkId;
    this.researchStageId = json.researchStageId;

    if(json.checkmark != null){
      this.checkmark = new CheckMark();
      this.checkmark.parseFromJSON(json.checkmark);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      title: this.checkmark.title,
      description: this.checkmark.description,
      hasInput: this.checkmark.hasInput
    };
  }
}

//Research Stage
export class ResearchStage {
  id: number;
  title: string;
  description: string;
  timeLimit: number;
  researchStageUploads: ResearchStageUpload[] = [];
  researchStageCheckMarks: ResearchStageCheckMark[] = [];
  researchStageReminders: ResearchStageReminder[] = [];
  researchStageResources: ResearchStageResource[] = [];

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.title = json.title;
    this.description = json.description;
    this.timeLimit = json.timeLimit;

    //Research type check marks
    if(json.research_stage_check_marks){
      for(let i = 0; i < json.research_stage_check_marks.length; ++i){
        let result = new ResearchStageCheckMark();
        result.parseFromJSON(json.research_stage_check_marks[i]);
        this.researchStageCheckMarks.push(result);
      }
    }

    //Research stage reminders
    if(json.research_stage_reminders){
      for(let i = 0; i < json.research_stage_reminders.length; ++i){
        let result = new ResearchStageReminder();
        result.parseFromJSON(json.research_stage_reminders[i]);
        this.researchStageReminders.push(result);
      }
    }

    //Research stage uploads
    if(json.research_stage_uploads){
      for(let i = 0; i < json.research_stage_uploads.length; ++i){
        let result = new ResearchStageUpload();
        result.parseFromJSON(json.research_stage_uploads[i]);
        this.researchStageUploads.push(result);
      }
    }

    //Research stage resources
    if(json.research_stage_resources){
      for(let i = 0; i < json.research_stage_resources.length; ++i){
        let result = new ResearchStageResource();
        result.parseFromJSON(json.research_stage_resources[i]);
        this.researchStageResources.push(result);
      }
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {

    //Research stage check mark
    let research_stage_check_marks = [];
    for(let i = 0; i < this.researchStageCheckMarks.length; ++i){
      research_stage_check_marks.push(this.researchStageCheckMarks[i].toJSON())
    }

    //Research stage reminder
    let research_stage_reminders = [];
    for(let i = 0; i < this.researchStageReminders.length; ++i){
      research_stage_reminders.push(this.researchStageReminders[i].toJSON())
    }

    //Research stage upload
    let research_stage_uploads = [];
    for(let i = 0; i < this.researchStageUploads.length; ++i){
      research_stage_uploads.push(this.researchStageUploads[i].toJSON())
    }

    //Research stage resource
    let research_stage_resources = [];
    for(let i = 0; i < this.researchStageResources.length; ++i){
      research_stage_resources.push(this.researchStageResources[i].toJSON())
    }

    return {
      title: this.title,
      description: this.description,
      timeLimit: this.timeLimit,
      research_stage_check_marks: research_stage_check_marks,
      research_stage_reminders: research_stage_reminders,
      research_stage_uploads: research_stage_uploads,
      research_stage_resources: research_stage_resources
    };
  }
}

//Research Stage Reminder
export class ResearchStageReminder {
  id: number;
  researchStageId: number;
  timeAfterStageStart: number;
  message: number;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.researchStageId = json.researchStageId;
    this.timeAfterStageStart = json.timeAfterStageStart;
    this.message = json.message;

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      message: this.message,
      timeAfterStageStart: this.timeAfterStageStart
    };
  }
}

//Research Stage Upload
export class ResearchStageUpload {
  id: number;
  researchStageId: number;
  title: string;
  description: string;
  type: string;
  approvalRequired: boolean;
  studentUpload: StudentUpload;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.researchStageId = json.researchStageId;
    this.title = json.title;
    this.description = json.description;
    this.type = json.type;
    this.approvalRequired = json.approvalRequired;

    if(json.student_upload != null){
      this.studentUpload = new StudentUpload();
      this.studentUpload.parseFromJSON(json.student_upload);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      title: this.title,
      description: this.description,
      type: this.type,
      approvalRequired: this.approvalRequired,
    };
  }
}

//Student Upload
export class StudentUpload {
  id: number;
  researchStageUploadId: number;
  uploadId: number;
  studentId: number;
  researchId: number;
  updatedBy: number;
  status: string;
  upload: Upload;
  commentCount: number = 0;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.researchStageUploadId = json.researchStageUploadId;
    this.uploadId = json.uploadId;
    this.studentId = json.studentId;
    this.researchId = json.researchId;
    this.updatedBy = json.updatedBy;
    this.status = json.status;

    if(json.upload != null){
      this.upload = new Upload();
      this.upload.parseFromJSON(json.upload);
    }

    if(json.comment_count){
      this.commentCount = json.comment_count;
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }
}

//Upload
export class Upload {
  id: number;
  size: number;
  linkPublic: string;
  linkStorage: string;
  fileName: string;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.size = json.size;
    this.linkPublic = json.linkPublic;
    this.linkStorage = json.linkStorage;
    this.fileName = json.fileName;

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }
}

//Upload comment
export class UploadComment {
  id: number;
  userId: number;
  studentUploadId: number;
  content: string;
  user: User;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.userId = json.userId;
    this.studentUploadId = json.studentUploadId;
    this.content = json.content;

    if(json.user != null){
      this.user = new User();
      this.user.parseFromJSON(json.user);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }
}


//Research Stage Resource
export class ResearchStageResource {
  id: number;
  researchStageId: number;
  resourceId: number;
  resource: Resource;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.researchStageId = json.researchStageId;
    this.resourceId = json.resourceId;

    //Resource
    if(json.resource){
        this.resource = new Resource();
        this.resource.parseFromJSON(json.resource);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }

  public toJSON() {
    return {
      resourceId: this.resource.id,
    };
  }
}

//Notification
export class Notification {
  id: number;
  userId: number;
  title: string;
  content: string;
  type: string;
  meta: any;
  isRead: boolean;
  dateRead: number;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.userId = json.userId;
    this.title = json.title;
    this.content = json.content;
    this.type = json.type;
    this.meta = json.meta;
    this.isRead = json.isRead;
    this.dateRead = json.dateRead;

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }
}

//Research Supervisor
export class ResearchSupervisor {
  id: number;
  researchId: number;
  supervisorId: number;
  user: User;

  dateCreated: number;
  dateUpdated: number;

  public parseFromJSON(json) {
    this.id = json.id;
    this.researchId = json.researchId;
    this.supervisorId = json.supervisorId;

    if(json.user != null){
      this.user = new User();
      this.user.parseFromJSON(json.user);
    }

    this.dateCreated = json.dateCreated;
    this.dateUpdated = json.dateUpdated;
  }
}
