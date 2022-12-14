/**
 * constant values used in the project
 */

export class AppConstants {
    /**
     * url connection strings
     */
    // local api connection url
    public static get localURL(): string { return "http://localhost:3000/api"; }
    // heroku api connection url
    public static get herokuURL(): string { return "https://dt198g-speed-dating.herokuapp.com/api"; }
    // mongoDB connection url
    public static get mongoDB(): string { return "mongodb+srv://miunStudentAnton:studentCloud@dt190g.lpdi2.mongodb.net/Speed-Dating"; }

    /**
     * socket
     */
    // socket prot
    public static get socketPort(): number { return 12345; }
}





/**
 * constant values used in the project
 */

/**
 * url connection strings
 */
// local api connection url
export const localUrl = "http://localhost:3000/api";
// heroku api connection url
export const herokuUrl = "https://dt198g-speed-dating.herokuapp.com/api";
// mongoDB connection url
export const mongoDBUrl = "mongodb+srv://miunStudentAnton:studentCloud@dt190g.lpdi2.mongodb.net/Speed-Dating";

/**
 * socket
 */
// socket prot
export const socketPort = 12345;